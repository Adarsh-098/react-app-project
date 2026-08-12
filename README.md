# React App Project

## 1. Introduction

This project demonstrates the fundamentals of React by creating a functional Product Store web application.

The application demonstrates React components, props, state management, event handling, and data flow between components.

Users can view products and add products to a shopping cart. The cart counter updates dynamically when a product is added.

## 2. Objectives

The objectives of this project are:

- Understand React components.
- Use props to pass data between components.
- Demonstrate data flow between components.
- Manage state using React's useState Hook.
- Handle user events.
- Create reusable components.
- Build a functional web application.

## 3. Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite
- Node.js
- Visual Studio Code
- Git
- GitHub

## 4. Application Features

The application provides:

- Product listing
- Product names
- Product descriptions
- Product prices
- Add to Cart functionality
- Dynamic cart counter
- Reusable React components
- Props and state management

## 5. React Components

The application contains three main child components.

### Header

The Header component displays the title of the application.

It receives the title using props.

### ProductList

The ProductList component receives the product data and displays the products.

It uses the map() function to create a ProductCard for each product.

### ProductCard

The ProductCard component displays an individual product.

It receives product information and the Add to Cart function through props.

## 6. Props

Props are used to pass data from a parent component to a child component.

For example:

```jsx
<Header title="My Product Store" />