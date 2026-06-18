document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const toggleIcon = themeToggle.querySelector('.toggle-icon');
    const emailForm = document.getElementById('emailForm');
    const emailTypeSelect = document.getElementById('emailType');
    const dynamicFieldsContainer = document.getElementById('dynamicFieldsContainer');
    const loadingState = document.getElementById('loadingState');
    const outputCard = document.getElementById('outputCard');
    const emailSubject = document.getElementById('emailSubject');
    const emailContent = document.getElementById('emailContent');
    const errorState = document.getElementById('errorState');
    const errorMessage = document.getElementById('errorMessage');
    const copyBtn = document.getElementById('copyBtn');
    const newEmailBtn = document.getElementById('newEmailBtn');
    const clearErrorBtn = document.getElementById('clearErrorBtn');

    // Theme Toggle Logic
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(currentTheme);

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(currentTheme);
    });

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        if (theme === 'dark') {
            toggleIcon.textContent = '☀️';
            themeToggle.title = 'Switch to light mode';
        } else {
            toggleIcon.textContent = '🌙';
            themeToggle.title = 'Switch to dark mode';
        }
    }

    // Dynamic Fields Metadata Definition
    const emailFields = {
        leave_request: [
            { id: 'recipient_name', label: 'Advisor / Manager Name', type: 'text', placeholder: 'e.g., Dr. Kumar', required: true },
            { id: 'reason', label: 'Reason for Leave', type: 'text', placeholder: 'e.g., Fever, Family function', required: true },
            { id: 'absent_from', label: 'Absent From', type: 'text', placeholder: 'e.g., 12 Feb', required: true },
            { id: 'absent_to', label: 'Absent To', type: 'text', placeholder: 'e.g., 14 Feb', required: true }
        ],
        job_application: [
            { id: 'recipient_name', label: 'Hiring Manager / Recipient Name', type: 'text', placeholder: 'e.g., HR Team', required: true },
            { id: 'job_title', label: 'Job Title / Role', type: 'text', placeholder: 'e.g., Software Engineer', required: true },
            { id: 'company_name', label: 'Company Name', type: 'text', placeholder: 'e.g., Google', required: true },
            { id: 'experience', label: 'Key Skills / Experience', type: 'textarea', placeholder: 'e.g., 3 years of React development, Node.js...', required: true }
        ],
        complaint: [
            { id: 'company_name', label: 'Company / Service Name', type: 'text', placeholder: 'e.g., Amazon Support', required: true },
            { id: 'issue', label: 'Issue / Complaint Details', type: 'textarea', placeholder: 'e.g., Received a damaged item and delivery was delayed...', required: true },
            { id: 'reference_id', label: 'Order / Reference ID (Optional)', type: 'text', placeholder: 'e.g., #123-456789', required: false },
            { id: 'resolution', label: 'Desired Resolution', type: 'text', placeholder: 'e.g., Replacement item, full refund', required: true }
        ],
        follow_up: [
            { id: 'recipient_name', label: 'Recipient Name', type: 'text', placeholder: 'e.g., Jane Doe', required: true },
            { id: 'topic', label: 'Topic / Previous Interaction', type: 'text', placeholder: 'e.g., Interview on Tuesday', required: true },
            { id: 'message', label: 'Key Request / Question', type: 'textarea', placeholder: 'e.g., Checking if there are any updates regarding the next steps...', required: true }
        ],
        meeting_request: [
            { id: 'recipient_name', label: 'Recipient Name', type: 'text', placeholder: 'e.g., Project Team, Client', required: true },
            { id: 'purpose', label: 'Meeting Purpose / Topic', type: 'text', placeholder: 'e.g., Project Kickoff', required: true },
            { id: 'date_time', label: 'Proposed Date & Time', type: 'text', placeholder: 'e.g., Monday at 3:00 PM', required: true },
            { id: 'duration', label: 'Duration (Optional)', type: 'text', placeholder: 'e.g., 30 minutes, 1 hour', required: false }
        ],
        resignation: [
            { id: 'recipient_name', label: 'Manager Name', type: 'text', placeholder: 'e.g., John Smith', required: true },
            { id: 'job_title', label: 'Job Title', type: 'text', placeholder: 'e.g., Analyst', required: true },
            { id: 'last_day', label: 'Last Working Day', type: 'text', placeholder: 'e.g., June 30, 2026', required: true },
            { id: 'reason', label: 'Reason for Resignation (Optional)', type: 'text', placeholder: 'e.g., Career advancement, personal reasons', required: false }
        ]
    };

    // Render dynamic form fields based on selected email type
    function renderFields(emailType) {
        dynamicFieldsContainer.innerHTML = '';
        const fields = emailFields[emailType] || [];
        
        fields.forEach((field, index) => {
            const fieldGroup = document.createElement('div');
            fieldGroup.className = 'form-group dynamic-field-group';
            fieldGroup.style.animationDelay = `${index * 0.08}s`;
            
            const label = document.createElement('label');
            label.className = 'form-label';
            label.setAttribute('for', field.id);
            label.textContent = field.label;
            
            let input;
            if (field.type === 'textarea') {
                input = document.createElement('textarea');
                input.className = 'form-input';
                input.style.resize = 'vertical';
                input.style.minHeight = '100px';
                input.rows = 3;
            } else {
                input = document.createElement('input');
                input.type = field.type;
                input.className = 'form-input';
            }
            
            input.id = field.id;
            input.name = field.id;
            input.placeholder = field.placeholder;
            if (field.required) {
                input.required = true;
            }
            
            fieldGroup.appendChild(label);
            fieldGroup.appendChild(input);
            dynamicFieldsContainer.appendChild(fieldGroup);
        });
    }

    // Set up change listener for Email Type dropdown
    emailTypeSelect.addEventListener('change', function(e) {
        renderFields(e.target.value);
    });

    // Initial render on page load
    renderFields(emailTypeSelect.value);

    // Form submission
    emailForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const emailType = emailTypeSelect.value;
        const tone = document.getElementById('tone').value;
        const language = document.getElementById('language').value;
        
        // Collect dynamic context values
        const context = {};
        const fields = emailFields[emailType] || [];
        for (const field of fields) {
            const input = document.getElementById(field.id);
            if (input) {
                context[field.id] = input.value.trim();
            }
        }

        await generateEmail({
            email_type: emailType,
            tone: tone,
            language: language,
            context: context
        });
    });

    // Generate email request function
    async function generateEmail(payload) {
        hideAllStates();
        showLoading();

        try {
            const response = await fetch('/generate-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to generate email');
            }

            hideLoading();
            displayEmail(data.subject, data.email);
        } catch (error) {
            hideLoading();
            showError(error.message || 'An error occurred while generating the email');
        }
    }

    // Display parsed subject and email
    function displayEmail(subject, content) {
        emailSubject.textContent = subject;
        emailContent.textContent = content;
        outputCard.classList.remove('hidden');
        outputCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Show loading state
    function showLoading() {
        loadingState.classList.remove('hidden');
    }

    // Hide loading state
    function hideLoading() {
        loadingState.classList.add('hidden');
    }

    // Show error
    function showError(message) {
        errorMessage.textContent = message;
        errorState.classList.remove('hidden');
        errorState.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Hide all states
    function hideAllStates() {
        loadingState.classList.add('hidden');
        outputCard.classList.add('hidden');
        errorState.classList.add('hidden');
    }

    // Copy formatted email to clipboard
    copyBtn.addEventListener('click', function() {
        const subject = emailSubject.textContent;
        const body = emailContent.textContent;
        const fullEmail = `Subject: ${subject}\n\n${body}`;

        navigator.clipboard.writeText(fullEmail).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<span class="copy-icon">✓</span> Copied!';
            copyBtn.style.opacity = '1';

            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.opacity = '0.7';
            }, 2000);
        }).catch(() => {
            showError('Failed to copy to clipboard');
        });
    });

    // Create new email
    newEmailBtn.addEventListener('click', function() {
        hideAllStates();
        const inputs = dynamicFieldsContainer.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.value = '';
        });
        const firstInput = dynamicFieldsContainer.querySelector('.form-input');
        if (firstInput) {
            firstInput.focus();
        }
    });

    // Clear error state and retry
    clearErrorBtn.addEventListener('click', function() {
        hideAllStates();
        const firstInput = dynamicFieldsContainer.querySelector('.form-input');
        if (firstInput) {
            firstInput.focus();
        }
    });
});
