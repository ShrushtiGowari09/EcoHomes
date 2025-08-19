# 🏡 EcoHomes Realty Website

EcoHomes Realty is a responsive real estate website designed for showcasing modern eco-friendly apartments.  
Built with **HTML, CSS, JavaScript, Bootstrap, and PHP**, the project demonstrates a clean design, user-friendly interface, and basic backend functionality (contact form with OTP validation).

---

## ✨ Features

- 🎨 **Modern UI/UX** – Attractive homepage with a hero section and smooth navigation  
- 🏢 **Apartment Plans** – Display of multiple flat plans with images and details  
- 🌿 **Amenities Section** – Highlighting eco-friendly lifestyle features  
- 📸 **Image Gallery** – Showcase of interiors, exteriors, and surroundings  
- 📍 **Location Section** – Information about Virar West, Palghar, Maharashtra  
- 📞 **Contact Form with OTP** – Users can submit inquiries securely  
- 📧 **Localhost Logging** – Contact form entries saved to a log file (since mail is disabled on XAMPP)  
- 📱 **Responsive Design** – Optimized for desktop, tablet, and mobile devices  

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Bootstrap, JavaScript  
- **Backend:** PHP  
- **Database (optional):** MySQL (not required for local file logging mode)  
- **Server:** XAMPP (Apache + PHP)  

---

## 📂 Project Structure
 ```bash
EcoHomes/
│── api/
│ └── contact.php # Handles contact form submissions
│── assets/
│ ├── css/ # Custom stylesheets
│ ├── js/ # JavaScript files
│ ├── img/ # Images (logo, gallery, etc.)
│── index.html # Main homepage
│── contact_test.log # Local log file for enquiries
│── README.md # Project documentation
 ```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
 ```bash
git clone https://github.com/ShrushtiGowari09/EcoHomes.git

cd EcoHomes
 ```
### 2️⃣ Run Locally

Install XAMPP

Place the EcoHomes folder inside htdocs.

Start Apache in XAMPP Control Panel.

Visit in browser:
 ```bash
http://localhost/EcoHomes/
 ```
📧 Contact Form (Demo OTP)

Enter details in the contact form.

OTP required = 123456 (for demo).

Entries are saved in contact_test.log inside /api folder.

---
### 📌 Future Enhancements

✅ Connect to MySQL database for storing enquiries

✅ Enable real email sending via PHPMailer or SMTP

✅ Add user authentication for admin panel to view enquiries

---
### 👩‍💻 Author

Shrushti Gowari
🔗 GitHub Profile

---
### 📜 License

This project is licensed under the MIT License – free to use and modify.
