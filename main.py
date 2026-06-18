print('Stella‑Bridal backend active')
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

app = Flask(__name__, static_folder='.')
CORS(app)

# ── CONFIG ──────────────────────────────────────────────
BUSINESS_EMAIL = "stellebridal01@gmail.com"
BUSINESS_PHONE = "+2349159536211"
BUSINESS_NAME  = "Stellle Bridal Enterprise"

# ── SERVE FRONTEND ──────────────────────────────────────
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('.', filename)

# ── CONTACT FORM ENDPOINT ────────────────────────────────
@app.route('/api/contact', methods=['POST'])
def contact():
    """
    Receives contact form submissions from the website.
    Expected JSON body:
    {
        "name": "Client Name",
        "email": "client@email.com",
        "service": "Wedding Gown Rental",
        "message": "I would like to book..."
    }
    """
    try:
        data = request.get_json()

        name    = data.get('name', '').strip()
        email   = data.get('email', '').strip()
        service = data.get('service', '').strip()
        message = data.get('message', '').strip()

        # Basic validation
        if not name or not email or not message:
            return jsonify({
                'success': False,
                'error': 'Name, email, and message are required.'
            }), 400

        # Log the enquiry (you can replace this with a database later)
        print(f"\n📬 New Enquiry Received!")
        print(f"   Name:    {name}")
        print(f"   Email:   {email}")
        print(f"   Service: {service}")
        print(f"   Message: {message}\n")

        # Optional: Send email notification (configure SMTP details below)
        # send_email_notification(name, email, service, message)

        return jsonify({
            'success': True,
            'message': f'Thank you {name}! We will get back to you shortly. 🧡'
        }), 200

    except Exception as e:
        print(f"Error processing contact form: {e}")
        return jsonify({
            'success': False,
            'error': 'Something went wrong. Please try again.'
        }), 500


# ── SERVICES ENDPOINT ────────────────────────────────────
@app.route('/api/services', methods=['GET'])
def get_services():
    """Returns all services offered by Stellle Bridal Enterprise."""
    services = [
        {
            "id": 1,
            "name": "Wedding Gown Rentals",
            "icon": "👗",
            "description": "Curated collection of breathtaking wedding gowns for your special day.",
            "category": "bridal"
        },
        {
            "id": 2,
            "name": "Fine Jewelry",
            "icon": "💍",
            "description": "Dazzling bridal jewelry and accessories to complement your look.",
            "category": "bridal"
        },
        {
            "id": 3,
            "name": "Event Planning",
            "icon": "🎉",
            "description": "Full event planning for weddings, birthdays, and corporate events.",
            "category": "events"
        },
        {
            "id": 4,
            "name": "Wedding & Custom Cakes",
            "icon": "🎂",
            "description": "Artisan-crafted cakes for weddings and any occasion.",
            "category": "food"
        },
        {
            "id": 5,
            "name": "Event Catering",
            "icon": "🍽️",
            "description": "Full catering services for events of all sizes.",
            "category": "food"
        },
        {
            "id": 6,
            "name": "Pastries & Confections",
            "icon": "🥐",
            "description": "Freshly made pastries and sweet treats to delight your guests.",
            "category": "food"
        }
    ]
    return jsonify({'success': True, 'services': services}), 200


# ── BOOKING ENQUIRY ENDPOINT ─────────────────────────────
@app.route('/api/booking', methods=['POST'])
def booking():
    """
    Handles booking requests.
    Expected JSON body:
    {
        "name": "Client Name",
        "email": "client@email.com",
        "phone": "08012345678",
        "service_id": 1,
        "event_date": "2025-12-25",
        "notes": "Additional notes..."
    }
    """
    try:
        data = request.get_json()

        name       = data.get('name', '').strip()
        email      = data.get('email', '').strip()
        phone      = data.get('phone', '').strip()
        service_id = data.get('service_id')
        event_date = data.get('event_date', '').strip()
        notes      = data.get('notes', '').strip()

        if not name or not email or not service_id:
            return jsonify({
                'success': False,
                'error': 'Name, email, and service are required.'
            }), 400

        print(f"\n📅 New Booking Request!")
        print(f"   Name:       {name}")
        print(f"   Email:      {email}")
        print(f"   Phone:      {phone}")
        print(f"   Service ID: {service_id}")
        print(f"   Event Date: {event_date}")
        print(f"   Notes:      {notes}\n")

        return jsonify({
            'success': True,
            'message': f'Booking request received! We will confirm with you at {email} soon. 🧡'
        }), 200

    except Exception as e:
        print(f"Error processing booking: {e}")
        return jsonify({
            'success': False,
            'error': 'Something went wrong. Please try again.'
        }), 500


# ── OPTIONAL: EMAIL NOTIFICATION ────────────────────────
def send_email_notification(name, email, service, message):
    """
    Optional email notification when a form is submitted.
    Configure your SMTP settings to enable this.
    """
    try:
        SMTP_HOST = "smtp.gmail.com"
        SMTP_PORT = 587
        SMTP_USER = BUSINESS_EMAIL
        SMTP_PASS = os.environ.get('EMAIL_PASSWORD', '')  # Set in environment

        msg = MIMEMultipart()
        msg['From']    = SMTP_USER
        msg['To']      = BUSINESS_EMAIL
        msg['Subject'] = f"New Enquiry from {name} — {BUSINESS_NAME}"

        body = f"""
New enquiry received on your website!

Name:    {name}
Email:   {email}
Service: {service}
Message: {message}

Reply to: {email}
        """
        msg.attach(MIMEText(body, 'plain'))

        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)

        print("✅ Email notification sent!")

    except Exception as e:
        print(f"⚠️ Email notification failed: {e}")


# ── RUN SERVER ───────────────────────────────────────────
if __name__ == '__main__':
    print(f"🌸 {BUSINESS_NAME} Server Starting...")
    print(f"📧 {BUSINESS_EMAIL}")
    print(f"📞 {BUSINESS_PHONE}")
    print(f"🌐 Visit: http://localhost:5000\n")
    app.run(debug=True, host='0.0.0.0', port=5000)
