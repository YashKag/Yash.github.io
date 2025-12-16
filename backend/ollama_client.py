"""
Ollama Client - Wrapper for communicating with local Ollama API
"""
import requests
import json

OLLAMA_BASE_URL = "http://localhost:11434"

def check_ollama_health():
    """Check if Ollama server is running and accessible."""
    try:
        response = requests.get(f"{OLLAMA_BASE_URL}/api/tags", timeout=5)
        return response.status_code == 200
    except requests.exceptions.RequestException:
        return False

def get_available_models():
    """Get list of available models from Ollama."""
    try:
        response = requests.get(f"{OLLAMA_BASE_URL}/api/tags", timeout=5)
        if response.status_code == 200:
            data = response.json()
            return [model["name"] for model in data.get("models", [])]
        return []
    except requests.exceptions.RequestException:
        return []

def analyze_news(text: str, model: str = "llama2") -> dict:
    """
    Analyze news text for fake news indicators using Ollama.
    
    Args:
        text: The news article text to analyze
        model: The Ollama model to use (default: llama2)
    
    Returns:
        dict with verdict, confidence, explanation, and red_flags
    """
    
    prompt = f"""You are an expert fact-checker analyzing news for misinformation. You MUST give a clear verdict.

IMPORTANT RULES:
- Be DECISIVE. Avoid "UNCERTAIN" unless the text is truly ambiguous (less than 20% of cases).
- If you see ANY clear red flags, verdict should be "FAKE"
- If the text appears factual with no major issues, verdict should be "REAL"
- Only use "UNCERTAIN" if the text is too short or genuinely mixed signals

SIGNS OF FAKE NEWS (if 2+ present, likely FAKE):
- Sensationalist language, ALL CAPS, excessive exclamation marks
- No sources, dates, or author names
- Emotional manipulation (fear, anger, outrage)
- "They don't want you to know" or conspiracy framing
- Too-good-to-be-true claims
- Poor grammar/spelling

SIGNS OF REAL NEWS (if 3+ present, likely REAL):
- Named sources and citations
- Balanced reporting showing multiple perspectives  
- Specific dates, places, and verifiable details
- Professional tone without emotional manipulation
- Published by known news organization

NEWS ARTICLE TO ANALYZE:
\"\"\"
{text}
\"\"\"

Respond with ONLY this JSON (no other text):
{{
    "verdict": "REAL" or "FAKE" or "UNCERTAIN",
    "confidence": (number 60-95, be confident in your analysis),
    "explanation": "2-3 sentence explanation",
    "red_flags": ["specific concerns found"],
    "credibility_indicators": ["positive signs found"]
}}"""

    try:
        response = requests.post(
            f"{OLLAMA_BASE_URL}/api/generate",
            json={
                "model": model,
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.5,  # Slightly higher for more confident responses
                    "top_p": 0.9,
                }
            },
            timeout=120
        )
        
        if response.status_code == 200:
            result = response.json()
            response_text = result.get("response", "")
            
            # Try to parse JSON from response
            try:
                # Find JSON in response (in case model adds extra text)
                start_idx = response_text.find("{")
                end_idx = response_text.rfind("}") + 1
                if start_idx != -1 and end_idx > start_idx:
                    json_str = response_text[start_idx:end_idx]
                    analysis = json.loads(json_str)
                    return {
                        "success": True,
                        "verdict": analysis.get("verdict", "UNCERTAIN"),
                        "confidence": analysis.get("confidence", 50),
                        "explanation": analysis.get("explanation", "Analysis completed."),
                        "red_flags": analysis.get("red_flags", []),
                        "credibility_indicators": analysis.get("credibility_indicators", [])
                    }
            except json.JSONDecodeError:
                # If JSON parsing fails, return raw response
                return {
                    "success": True,
                    "verdict": "UNCERTAIN",
                    "confidence": 50,
                    "explanation": response_text,
                    "red_flags": [],
                    "credibility_indicators": []
                }
        
        return {
            "success": False,
            "error": f"Ollama API error: {response.status_code}"
        }
        
    except requests.exceptions.Timeout:
        return {
            "success": False,
            "error": "Analysis timed out. The model may be loading or the text is too long."
        }
    except requests.exceptions.RequestException as e:
        return {
            "success": False,
            "error": f"Failed to connect to Ollama: {str(e)}"
        }
