# ☕ Coffee Rating Application

🌐 **Live Demo:** https://coffee-rating-application-x38l.onrender.com

💻 **GitHub Repository:** https://github.com/divyaroja2008-maker/Coffee-Rating-Application# ☕ Coffee Rating Application

A simple coffee voting application built using Python, Flask, SQLite, HTML, CSS and JavaScript.

## Features

- Display five different coffee items.
- Vote for your favourite coffee.
- Store votes in an SQLite database.
- Update vote counts automatically.
- Sort coffee items by vote count.
- Highlight the leading coffee.
- Return a 404 error for unknown coffee items.
- Preserve votes after server restart.

## Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript

## Project Structure

Coffee-Rating-Application/
│
├── app.py
├── coffee.db
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

## Installation and Setup

1. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_LINK

2. Open the project folder:

   cd Coffee-Rating-Application

3. Install dependencies:

   python -m pip install -r requirements.txt

4. Run the application:

   python app.py

5. Open your browser:

   http://127.0.0.1:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /items | Display all coffee items |
| POST | /items/<id>/vote | Add a vote |

## Database

SQLite stores coffee item names and vote counts. Votes remain saved after restarting the Flask server.

## Author

Developed as a Virtual Works Internship Task.
## 📸 Application Screenshot

![Coffee Rating Application](coffee-rating-screenshot.png)
