const ShoppingCart = require('../src/ShoppingCart');
describe('ShoppingCart', () => {
  test('should add one unit when quantity is omitted', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    cart.addItem({ name: 'Book', price: 50000 });
    const result = cart.getItemCount();
    // Assert
    expect(result).toBe(1);
  });
  test('should combine quantities when names match', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    // Act
    cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
    const result = cart.items;
    // Assert
    expect(result).toEqual([{ name: 'Book', price: 50000, quantity: 3 }]);
  });
  test('should increment by one when a duplicate has no quantity', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    // Act
    cart.addItem({ name: 'Book', price: 50000 });
    const result = cart.getItemCount();
    // Assert
    expect(result).toBe(2);
  });
  test('should remove only the selected item when it exists', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    cart.addItem({ name: 'Pen', price: 5000, quantity: 2 });
    // Act
    cart.removeItem('Book');
    const result = cart.calculateSubtotal();
    // Assert
    expect(result).toBe(10000);
  });
  test('should return zero when the cart is empty', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act

    const result = cart.calculateSubtotal();
    // Assert
    expect(result).toBe(0);
  });
  test('should sum prices when quantities differ', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    cart.addItem({ name: 'Pen', price: 5000, quantity: 2 });
    // Act

    const result = cart.calculateSubtotal();
    // Assert
    expect(result).toBe(60000);
  });
  test('should sum quantities when products differ', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    cart.addItem({ name: 'Pen', price: 5000, quantity: 2 });
    // Act

    const result = cart.getItemCount();
    // Assert
    expect(result).toBe(3);
  });
  test('should return subtotal when rates are omitted', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    // Act

    const result = cart.calculateTotal();
    // Assert
    expect(result).toBe(50000);
  });
  test('should apply discount when tax is zero', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    // Act

    const result = cart.calculateTotal(0.2);
    // Assert
    expect(result).toBe(40000);
  });
  test('should include tax when discount is zero', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    // Act

    const result = cart.calculateTotal(0, 0.1);
    // Assert
    expect(result).toBe(55000);
  });
  test('should tax the discounted price when both rates apply', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    cart.addItem({ name: 'Pen', price: 5000, quantity: 2 });
    // Act

    const result = cart.calculateTotal(0.2, 0.1);
    // Assert
    expect(result).toBe(52800);
  });
  test('should return zero when discount is full', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    // Act

    const result = cart.calculateTotal(1);
    // Assert
    expect(result).toBe(0);
  });
  test('should round the total when fractional', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'A', price: 101 });
    // Act

    const result = cart.calculateTotal(0, 0.1);
    // Assert
    expect(result).toBe(111);
  });
  test('should empty the cart when cleared', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ name: 'Book', price: 50000 });
    cart.addItem({ name: 'Pen', price: 5000, quantity: 2 });
    // Act
    cart.clear();
    const result = cart.items;
    // Assert
    expect(result).toEqual([]);
  });
  test('should throw an error when item is missing', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.addItem(null);
    // Assert
    expect(result).toThrow('Invalid item');
  });
  test('should throw an error when name is missing', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.addItem({ price: 1 });
    // Assert
    expect(result).toThrow('Invalid item');
  });
  test('should throw an error when price is missing', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.addItem({ name: 'A' });
    // Assert
    expect(result).toThrow('Invalid item');
  });
  test('should throw an error when price is negative', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.addItem({ name: 'A', price: -1 });
    // Assert
    expect(result).toThrow('Price cannot be negative');
  });
  test('should throw an error when quantity is zero', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.addItem({ name: 'A', price: 1, quantity: 0 });
    // Assert
    expect(result).toThrow('Invalid quantity');
  });
  test('should throw an error when product is absent', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.removeItem('Missing');
    // Assert
    expect(result).toThrow('Item not found');
  });
  test('should throw an error when discount is negative', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.calculateTotal(-0.1);
    // Assert
    expect(result).toThrow('Invalid discount rate');
  });
  test('should throw an error when discount exceeds one', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.calculateTotal(1.1);
    // Assert
    expect(result).toThrow('Invalid discount rate');
  });
  test('should throw an error when tax is negative', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.calculateTotal(0, -0.1);
    // Assert
    expect(result).toThrow('Invalid tax rate');
  });
  test('should throw an error when tax exceeds one', () => {
    // Arrange
    const cart = new ShoppingCart();
    // Act
    const result = () => cart.calculateTotal(0, 1.1);
    // Assert
    expect(result).toThrow('Invalid tax rate');
  });
});
