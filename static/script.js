document.addEventListener('DOMContentLoaded', function() {
    const emailForm = document.getElementById('emailForm');
    const subjectInput = document.getElementById('subject');
    const loadingState = document.getElementById('loadingState');
    const outputCard = document.getElementById('outputCard');
    const emailContent = document.getElementById('emailContent');
    const errorState = document.getElementById('errorState');
    const errorMessage = document.getElementById('errorMessage');
    const copyBtn = document.getElementById('copyBtn');
    const newEmailBtn = document.getElementById('newEmailBtn');
    const clearErrorBtn = document.getElementById('clearErrorBtn');

    // Form submission
    emailForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const subject = subjectInput.value.trim();

        if (!subject) {
            showError('Please enter an email subject');
            return;
        }

        await generateEmail(subject);
    });

    // Generate email function
    async function generateEmail(subject) {
        hideAllStates();
        showLoading();

        try {
            const response = await fetch('/generate-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ subject: subject })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to generate email');
            }

            hideLoading();
            displayEmail(data.email);
        } catch (error) {
            hideLoading();
            showError(error.message || 'An error occurred while generating the email');
        }
    }

    // Display email
    function displayEmail(content) {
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

    // Copy to clipboard
    copyBtn.addEventListener('click', function() {
        const content = emailContent.textContent;
        navigator.clipboard.writeText(content).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓';
            copyBtn.style.opacity = '1';

            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.opacity = '0.7';
            }, 2000);
        }).catch(() => {
            showError('Failed to copy to clipboard');
        });
    });

    // Create new email
    newEmailBtn.addEventListener('click', function() {
        hideAllStates();
        subjectInput.value = '';
        subjectInput.focus();
    });

    // Clear error
    clearErrorBtn.addEventListener('click', function() {
        hideAllStates();
        subjectInput.focus();
    });
});
