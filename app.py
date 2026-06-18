from flask import Flask, render_template, request, jsonify
from groq import Groq
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv(override=True)

app = Flask(__name__)

# Initialize Groq client
api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    # Fail fast with a clear message when the key isn't set
    raise ValueError("GROQ_API_KEY environment variable not set")

client = Groq(api_key=api_key)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/generate-email', methods=['POST'])
def generate_email():
    data = request.json or {}
    email_type = data.get('email_type', 'General')
    tone = data.get('tone', 'Professional')
    language = data.get('language', 'English')
    context = data.get('context', {})
    
    # Generate friendly email type label
    email_type_label = email_type.replace('_', ' ').title()
    
    # Construct user prompt based on context dictionary
    user_content = (
        f"Please write a {email_type_label} email in {language} with a {tone} tone.\n"
        "Here are the specific details you must incorporate:\n"
    )
    
    has_details = False
    for key, val in context.items():
        if val:
            label = key.replace('_', ' ').title()
            user_content += f"- {label}: {val}\n"
            has_details = True
            
    # Fallback to subject if no dynamic context fields are provided
    if not has_details and 'subject' in data:
        user_content += f"- Topic/Subject: {data['subject']}\n"
    
    try:
        system_content = (
            "You are an expert email writer. Create polished, context-appropriate emails.\n"
            f"You MUST generate the email in the language: {language}.\n"
            f"The tone of the email must be: {tone}.\n"
            "Format the response EXACTLY like this (with a double newline between subject and body):\n"
            "Subject: [Insert Subject Line here]\n\n"
            "[Insert Email Body here]"
        )

        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": system_content
                },
                {
                    "role": "user",
                    "content": user_content
                }
            ],
            temperature=0.7, # slightly lower for cleaner output formats
            max_tokens=1024,
            top_p=1,
            stream=False,
            stop=None
        )
        
        response_text = completion.choices[0].message.content.strip()
        
        # Parse the subject and email body
        subject_line = ""
        email_body = ""
        
        if response_text.lower().startswith("subject:"):
            parts = response_text.split("\n\n", 1)
            subject_line = parts[0][len("subject:"):].strip()
            if len(parts) > 1:
                email_body = parts[1].strip()
            else:
                email_body = ""
        else:
            lines = response_text.split("\n", 1)
            if lines[0].lower().startswith("subject:"):
                subject_line = lines[0][len("subject:"):].strip()
                email_body = lines[1].strip() if len(lines) > 1 else ""
            else:
                subject_line = f"{email_type_label} Email"
                email_body = response_text
                
        return jsonify({
            'subject': subject_line,
            'email': email_body
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    # Use PORT env var provided by hosting platforms (Render, Heroku, etc.)
    port = int(os.environ.get('PORT', 5000))
    # Allow overriding debug mode via FLASK_DEBUG env var (false by default)
    debug = os.environ.get('FLASK_DEBUG', 'false').lower() in ('1', 'true', 'yes')
    app.run(host='0.0.0.0', port=port, debug=debug)
