"""from flask import Flask, render_template, request, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
import os

app = Flask(__name__)

# 1. Setup Database Path
# This ensures the .db file is created in your 'app' folder
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'attendance.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# 2. Define the User Table (Database Schema)
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(15), nullable=False)

# 3. Create the Database File (.db)
# This block runs every time you start the app
with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return render_template('signup.html')

@app.route('/register', methods=['POST'])
def register():
    name = request.form.get('name')
    email = request.form.get('email')
    password = request.form.get('password')
    phone = request.form.get('phone')

    # Check if user already exists
    if User.query.filter_by(email=email).first():
        return "Error: Email already exists!"

    # Add new user to database
    new_user = User(name=name, email=email, password=password, phone=phone)
    db.session.add(new_user)
    db.session.commit()
# Inside routes.py
@app.route('/login', methods=['POST'])
def login():
    email = request.form.get('email')
    password = request.form.get('password')
    # Your login logic here (checking attendance.db)
    return "Login Successful"
    return f"Registration successful for {name}! Data saved in attendance.db"

if __name__ == '__main__':
    app.run(debug=True)"""
from flask import Flask, render_template, request, redirect, url_for, flash
from flask_sqlalchemy import SQLAlchemy
import os

app = Flask(__name__)
app.secret_key = 'super_secret_key_change_this' # Required for using flash messages

# 1. Setup Database Path
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'attendance.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# 2. Define the User Table
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(15), nullable=False)

# 3. Create the Database File
with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return render_template('signup.html')

@app.route('/register', methods=['POST'])
def register():
    name = request.form.get('name')
    email = request.form.get('email')
    password = request.form.get('password')
    phone = request.form.get('phone')

    # Check if user already exists
    if User.query.filter_by(email=email).first():
        flash("Error: Email already exists!")
        return redirect(url_for('index'))

    # Add new user to database
    new_user = User(name=name, email=email, password=password, phone=phone)
    db.session.add(new_user)
    db.session.commit()
    
    flash(f"Registration successful for {name}! Please sign in.")
    return redirect(url_for('index'))

@app.route('/login', methods=['POST'])
def login():
    email = request.form.get('email')
    password = request.form.get('password')

    # 1. Look for the user by email
    user = User.query.filter_by(email=email).first()

    # 2. Validate credentials
    if user and user.password == password:
        # Success! 
        # In a real app, you would use flask_login here to manage the session
        return f"<h1>Welcome back, {user.name}!</h1><p>Login Successful.</p>"
    else:
        # Failure
        flash("Invalid email or password.")
        return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True)