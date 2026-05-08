<div align="center"><img src="Logo.jpg" style="width: 220px; height: 220px;" /></div>

# <div align="center">ATTIRIA</div>

## Attiria - Nobero Clone: An E-commerce Web Application

This project is a full-stack e-commerce web application, a clone of the Nobero website, built using React for the frontend and Django with Django Rest Framework for the backend. It also includes a Scrapy spider to scrape product data from the original Nobero website.

<div align="center"><img src="App.png"/></div>

 <div align="center">
 <p>

[![Open Source Love svg1](https://badges.frapsoft.com/os/v1/open-source.svg?v=103)](https://github.com/ellerbrock/open-source-badges/)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen.svg?style=flat)
![Visitors](https://api.visitorbadge.io/api/Visitors?path=theeccentriccoder01%2FAttiria%20&countColor=%23263759&style=flat)
![GitHub Forks](https://img.shields.io/github/forks/theeccentriccoder01/Attiria)
![GitHub Repo Stars](https://img.shields.io/github/stars/theeccentriccoder01/Attiria)
![GitHub Contributors](https://img.shields.io/github/contributors/theeccentriccoder01/Attiria)
![GitHub Last Commit](https://img.shields.io/github/last-commit/theeccentriccoder01/Attiria)
![GitHub Repo Size](https://img.shields.io/github/repo-size/theeccentriccoder01/Attiria)
![GitHub Total Lines](https://sloc.xyz/github/theeccentriccoder01/Attiria)
![Github](https://img.shields.io/github/license/theeccentriccoder01/Attiria)
![GitHub Issues](https://img.shields.io/github/issues/theeccentriccoder01/Attiria)
![GitHub Closed Issues](https://img.shields.io/github/issues-closed-raw/theeccentriccoder01/Attiria)
![GitHub Pull Requests](https://img.shields.io/github/issues-pr/theeccentriccoder01/Attiria)
![GitHub Closed Pull Requests](https://img.shields.io/github/issues-pr-closed/theeccentriccoder01/Attiria)
 </p>
 </div>

 [![Open Source Helpers](https://www.codetriage.com/theeccentriccoder01/attiria/badges/users.svg)](https://www.codetriage.com/theeccentriccoder01/attiria)

## Table of Contents

  * [Features](https://www.google.com/search?q=%23features)
  * [Technologies Used](https://www.google.com/search?q=%23technologies-used)
  * [Getting Started](https://www.google.com/search?q=%23getting-started)
      * [Prerequisites](https://www.google.com/search?q=%23prerequisites)
      * [Backend Setup (Django API)](https://www.google.com/search?q=%23backend-setup-django-api)
      * [Frontend Setup (React)](https://www.google.com/search?q=%23frontend-setup-react)
      * [Scrapy Spider](https://www.google.com/search?q=%23scrapy-spider)
  * [Usage](https://www.google.com/search?q=%23usage)
  * [Contributing](https://www.google.com/search?q=%23contributing)

## Features

  * **Product Listing**: Browse a wide range of products categorized for easy navigation.
  * **Product Details**: View detailed information about each product, including price, description, and available SKUs (colors and sizes).
  * **Category-based Filtering**: Filter products based on categories clicked on the homepage.
  * **Responsive Design**: A user-friendly interface that adapts to various screen sizes.

## Technologies Used

**Frontend**:

  * React
  * React Router DOM
  * Axios
  * Tailwind CSS

**Backend**:

  * Django
  * Django Rest Framework
  * SQLite3 (for development)

**Scraping**:

  * Scrapy

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

  * Python 3.8+
  * Node.js and npm (or yarn)
  * pip (Python package installer)

### Backend Setup (Django API)

1.  **Navigate to the backend directory**:

    ```bash
    cd nobero_api
    ```

2.  **Create and activate a virtual environment**:

    ```bash
    python -m venv venv
    # On Windows
    .\venv\Scripts\activate
    # On macOS/Linux
    source venv/bin/activate
    ```

3.  **Apply migrations**:

    ```bash
    python manage.py makemigrations products
    python manage.py migrate
    ```

4.  **Load initial data (optional, but recommended after scraping)**:
    If you have scraped data into `data/products.json`, you can load it into the database:

    ```bash
    python manage.py load_products data/products.json
    ```

    (Note: The `load_products` command is a custom management command. Refer to `nobero_api/products/management/commands/load_products.py`)

5.  **Run the development server**:

    ```bash
    python manage.py runserver
    ```

    The API will be running at `http://127.0.0.1:8000/`.

### Frontend Setup (React)

1.  **Navigate to the frontend directory**:

    ```bash
    cd frontend
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the development server**:

    ```bash
    npm start
    # or
    yarn start
    ```

    The React app will be running at `http://localhost:3000/` (or another available port).

### Scrapy Spider

1.  **Navigate to the scraper directory**:

    ```bash
    cd nobero_scraper
    ```

2.  **Install Scrapy**:

    ```bash
    pip install scrapy
    ```

3.  **Run the spider to scrape data**:

    ```bash
    scrapy crawl nobero_spider -o ../nobero_api/data/products.json
    ```

    This command will run the `nobero_spider` and save the scraped data into `products.json` within the `nobero_api/data/` directory.

## Usage

1.  **Start the Django backend**: Follow the "Backend Setup" steps and ensure the Django server is running.
2.  **Start the React frontend**: Follow the "Frontend Setup" steps and ensure the React development server is running.
3.  **Access the application**: Open your web browser and navigate to `http://localhost:3000/`.
4.  **Browse categories**: Click on the images on the homepage to filter products by category.
5.  **View product details**: Click on a product to see its detailed information.

## Issue Creation ✴
Report bugs and  issues or propose improvements through our GitHub repository.

## Contribution Guidelines 📑

- Firstly Star(⭐) the Repository
- Fork the Repository and create a new branch for any updates/changes/issue you are working on.
- Start Coding and do changes.
- Commit your changes
- Create a Pull Request which will be reviewed and suggestions would be added to improve it.
- Add Screenshots and updated website links to help us understand what changes is all about.

- Check the [CONTRIBUTING.md](CONTRIBUTING.md) for detailed steps...

    
## Contributing

Enhance Attiria with your contributions! Whether you have innovative suggestions, spot bugs, or wish to introduce new features.
Contributions of any kind from anyone are always welcome🌟❕

Your insights are invaluable to us. Reach out to us team for any inquiries, feedback, or concerns.

## 📄 License

This project is open-source and available under the MIT License.

## 📞 Contact

Developed by [Eccentric Explorer](https://theeccentriccoder01.github.io/Me)

Feel free to reach out with any questions or feedback\!
