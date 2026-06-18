# MinAnjalagar v2.0 (மின் அஞ்சலகர்)

MinAnjalagar (மின் அஞ்சலகர்) is a modern, responsive web application that leverages the Groq API (using the `llama-3.3-70b-versatile` model) to automatically generate both professional subject lines and customized email bodies. 

Version 2.0 introduces structured AI-Powered Context Collection, dynamic forms, translation options, and a beautiful responsive UI supporting Light and Dark modes.

---

## ✨ Key Features in v2.0

* **AI-Powered Context Collection**: Replaces the single generic subject textbox with structured, dynamic input forms tailored to your specific email intent.
* **Diverse Email Types**:
  * 📝 **Leave Request**: Prompts for Advisor/Manager Name, Reason, Absent From, and Absent To dates.
  * 💼 **Job Application**: Prompts for Recipient Name, Job Title, Company Name, and Key Skills/Experience.
  * ⚠️ **Complaint**: Prompts for Company/Service Name, Complaint Details, Order/Reference ID, and Desired Resolution.
  * 🔄 **Follow-up**: Prompts for Recipient Name, Topic/Previous Interaction, and Key Request/Question.
  * 📅 **Meeting Request**: Prompts for Recipient Name, Meeting Purpose, Proposed Date & Time, and Duration.
  * 🚪 **Resignation**: Prompts for Manager Name, Job Title, Last Working Day, and Reason.
* **Tone Customization**: Tailor the tone of your message (choices: **Professional**, **Friendly**, **Formal**, **Persuasive**).
* **Multi-Language Support**: Automatically draft emails in **English**, **Tamil (தமிழ்)**, **Hindi (हिंदी)**, or **French (Français)**.
* **Dual Outputs**: Automatically generates both a polished, relevant **Subject Line** and a matching **Email Body**.
* **Persisted Dark & Light Themes**: Beautiful custom UI with an instant toggle. Respects system preference by default and saves your choice in local storage.
* **Premium User Experience**: Sleek Inter typography, smooth entrance transitions, instant copy-to-clipboard functionality, dynamic error handling, and clean loading animations.
* **Deployment-Ready**: Ready to deploy with preconfigured `Procfile` and `render.yaml`.

---

## 🛠️ Tech Stack

* **Backend**: Flask (Python 3.10+)
* **Frontend**: Semantic HTML5, Vanilla CSS3 (Custom Variables, glassmorphism, responsive grid), and Javascript (ES6+)
* **LLM Engine**: Groq API using the high-performance `llama-3.3-70b-versatile` model

---

## 📋 Prerequisites

* Python 3.10+
* A Groq API key (set as `GROQ_API_KEY` environment variable)

---

## 🚀 Local Setup

1. **Activate Virtual Environment** (recommended):
   *Windows (PowerShell):*
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate
   ```
   *macOS/Linux:*
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

2. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure API Key**:
   Create a `.env` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   FLASK_DEBUG=true
   ```
   Alternatively, configure it in your current shell:
   *PowerShell:*
   ```powershell
   $env:GROQ_API_KEY = "your-api-key-here"
   $env:FLASK_DEBUG = "true"
   ```

4. **Start the Application**:
   ```bash
   python app.py
   ```
   Then navigate to [http://localhost:5000](http://localhost:5000) in your web browser.

---

## 🌐 Production / Render Deployment

The repository includes a `Procfile` and a `render.yaml` template to simplify deployment as a Web Service on Render.

On Render:
1. Create a new Web Service and link your GitHub repository.
2. Select your deployment branch (e.g., `feature/ui-tamil` or `main`).
3. Render automatically picks up:
   * **Build Command**: `pip install -r requirements.txt`
   * **Start Command**: `gunicorn app:app --bind 0.0.0.0:$PORT --workers 2`
4. Add the `GROQ_API_KEY` environment variable in the Render Dashboard under **Environment** (ensure you hide/encrypt it as a secret value).

---

## ⚙️ Environment Variables

* `GROQ_API_KEY` — *Required*. Your Groq API client key.
* `FLASK_DEBUG` — *Optional*. Set to `true` to enable debug mode and live reloading locally.

---

## 📂 Files of Interest

* `app.py` — Flask backend handling the server initialization, routing, and Groq SDK payload structure
* `templates/index.html` — Core HTML page with structure for dynamic forms and state modals
* `static/style.css` — Custom CSS variables, responsive layout constraints, and dark/light color palette designs
* `static/script.js` — Client side form controller, dynamic field injector, clipboard APIs, and theme management
* `requirements.txt` — Python dependencies list (includes `groq`, `flask`, `python-dotenv`, and `gunicorn`)
* `Procfile` — Entry-point declaration for Gunicorn WSGI server
* `render.yaml` — Infrastructure specifications for simple Render hosting
* `newVerison.md` — Original specification outlining version changes

---
Made with ❤️ by AP — MinAnjalagar v2.0
