"""
API Views for AI Chatbot
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
from .models import ChatMessage
import logging

logger = logging.getLogger(__name__)


class ChatBotView(APIView):
    """AI Chatbot assistant for Chhattisgarh Social Listening"""
    
    def post(self, request):
        try:
            message = request.data.get('message', '').strip()
            session_id = request.data.get('session_id', 'default')
            
            if not message:
                return Response({
                    'error': 'Message is required'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Save user message
            ChatMessage.objects.create(
                role='user',
                content=message,
                session_id=session_id
            )
            
            # Get chat history (last 10 messages)
            history = ChatMessage.objects.filter(
                session_id=session_id
            ).order_by('-timestamp')[:10]
            
            # Build context from history
            context_messages = []
            for msg in reversed(history):
                context_messages.append({
                    'role': msg.role,
                    'content': msg.content
                })
            
            # Generate AI response based on provider
            provider = settings.LLM_PROVIDER
            
            if provider == 'gemini':
                response_text = self._generate_gemini_response(message, context_messages)
            elif provider == 'groq':
                response_text = self._generate_groq_response(message, context_messages)
            elif provider == 'ollama':
                response_text = self._generate_ollama_response(message, context_messages)
            else:
                response_text = "LLM provider not configured properly."
            
            # Save assistant message
            ChatMessage.objects.create(
                role='assistant',
                content=response_text,
                session_id=session_id
            )
            
            return Response({
                'response': response_text,
                'session_id': session_id
            })
            
        except Exception as e:
            logger.error(f"Error in ChatBotView: {str(e)}")
            return Response({
                'error': 'An error occurred while processing your request'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    def _generate_gemini_response(self, message, history):
        """Generate response using Google Gemini"""
        try:
            import google.generativeai as genai
            
            api_key = settings.GEMINI_API_KEY
            if not api_key:
                return "Gemini API key not configured. Please add GEMINI_API_KEY to .env file."
            
            genai.configure(api_key=api_key)
            
            model = genai.GenerativeModel(settings.GEMINI_MODEL)
            
            # Build system prompt
            system_prompt = """You are an AI assistant for the India Social Listening Dashboard.
Your role is to help government analysts understand public sentiment, governance issues, and emerging trends across India.

Key topics you help with:
- National governance and policy issues
- State-wise sentiment analysis
- Regional disparities and development
- Social welfare programs across India
- Infrastructure and economic development
- Public sentiment analysis nationwide

Provide concise, actionable insights about any Indian state or national issue. Keep responses under 3-4 sentences unless more detail is requested.
"""
            
            # Build full prompt with context
            full_prompt = f"{system_prompt}\n\nUser question: {message}"
            
            response = model.generate_content(full_prompt)
            
            return response.text
            
        except Exception as e:
            logger.error(f"Gemini error: {str(e)}")
            return f"Error generating response: {str(e)}"
    
    def _generate_groq_response(self, message, history):
        """Generate response using Groq"""
        try:
            from groq import Groq
            
            api_key = settings.GROQ_API_KEY if hasattr(settings, 'GROQ_API_KEY') else None
            if not api_key:
                return "Groq API key not configured."
            
            client = Groq(api_key=api_key)
            
            messages = [
                {
                    "role": "system",
                    "content": "You are an AI assistant for Chhattisgarh Social Listening Dashboard. Provide concise insights about governance, poverty, education, healthcare, and other issues in Chhattisgarh."
                }
            ]
            
            # Add history
            messages.extend(history)
            
            # Add current message
            messages.append({
                "role": "user",
                "content": message
            })
            
            response = client.chat.completions.create(
                model="mixtral-8x7b-32768",
                messages=messages,
                max_tokens=500,
                temperature=0.7
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            logger.error(f"Groq error: {str(e)}")
            return f"Error generating response: {str(e)}"
    
    def _generate_ollama_response(self, message, history):
        """Generate response using Ollama (local)"""
        try:
            import requests
            
            ollama_url = "http://localhost:11434/api/generate"
            
            response = requests.post(
                ollama_url,
                json={
                    "model": "llama2",
                    "prompt": f"You are an AI assistant for Chhattisgarh governance. User question: {message}",
                    "stream": False
                },
                timeout=30
            )
            
            if response.status_code == 200:
                return response.json()['response']
            else:
                return "Ollama service not available."
            
        except Exception as e:
            logger.error(f"Ollama error: {str(e)}")
            return "Ollama service not running. Start with: ollama serve"


class ChatHistoryView(APIView):
    """Get chat history for a session"""
    
    def get(self, request):
        session_id = request.query_params.get('session_id', 'default')
        
        messages = ChatMessage.objects.filter(
            session_id=session_id
        ).order_by('timestamp')
        
        data = [{
            'role': msg.role,
            'content': msg.content,
            'timestamp': msg.timestamp.isoformat(),
        } for msg in messages]
        
        return Response({'messages': data})
    
    def delete(self, request):
        """Clear chat history"""
        session_id = request.query_params.get('session_id', 'default')
        
        ChatMessage.objects.filter(session_id=session_id).delete()
        
        return Response({'message': 'Chat history cleared'})
