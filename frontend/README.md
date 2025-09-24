# Create Vite React app
npm create vite@latest moneyhub-frontend -- --template react
cd moneyhub-frontend

# Install dependencies
npm install axios react-router-dom

# Replace the default files with our code
# Delete the default src folder and replace with our files
# Update package.json with the one above
# Add vite.config.js

# Start the development server
npm run dev



mkdir moneyhub-backend
cd moneyhub-backend
python -m venv venv

# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install flask flask-cors flask-sqlalchemy

# Create the backend files (app.py, models.py, requirements.txt) as before
python app.py
