# Product Listing Interface

A simple e-commerce style product listing application built using HTML, CSS, and JavaScript.

The application fetches product data from a public API and dynamically generates product cards displaying product information such as image, title, brand, description, price, rating, stock, and category.

## Features

- Fetch product data from API
- Dynamic card generation using JavaScript
- Responsive product grid layout
- Product image display
- Error handling using try-catch
- User-friendly error message on failed API requests
- Add to Cart button UI

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API

## Project Structure

```text
product-listing-interface/
│
├── index.html
├── style.css
├── main.js
└── README.md
```

## Application Flow

```text
User Clicks Fetch Product Button
            │
            ▼
      API Request Sent
            │
            ▼
     Product Data Received
            │
            ▼
     Create Product Cards
            │
            ▼
   Append Cards to the DOM
            │
            ▼
      Display Products
```

## JavaScript Concepts Practiced

- DOM Manipulation
- Dynamic Element Creation
- Event Handling
- Fetch API
- Async/Await
- Error Handling
- forEach()
- Template Literals

## Screenshots

### Product Listing Interface

![Product Listing](image.png)

## Error Handling

The application validates API responses before processing data.

```javascript
if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}`);
}
```

If an error occurs, a message is displayed to the user:

```text
Failed to load products 🤐
```

## Known Issues

- The public API occasionally responds slowly.
- The API may sometimes fail to return data.
- Some product images may not load correctly due to API limitations.
- Clicking the fetch button multiple times will append duplicate products.

## Future Improvements

- Search Products
- Filter by Category
- Sort Products
- Loading Spinner
- Product Details Modal
- Shopping Cart Functionality
- Pagination
- Better Mobile Responsiveness

## API Used

https://api.freeapi.app/api/v1/public/randomproducts

## Learning Outcomes

Through this project I practiced:

- Working with REST APIs
- Handling asynchronous JavaScript
- Creating dynamic UI components
- Building responsive layouts
- Managing API errors gracefully
- Structuring data in an e-commerce style interface


### Product Loaded
![alt text](image.png)