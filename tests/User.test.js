const User = require('../src/User');
describe('User', () => {
  test('should return the correct name when data is valid', () => {
    // Arrange
    const user = new User('John', 'john@test.com', 25);
    // Act
    const result = user.getName();
    // Assert
    expect(result).toBe('John');
  });
  test('should return the correct email when data is valid', () => {
    // Arrange
    const user = new User('John', 'john@test.com', 25);
    // Act
    const result = user.getEmail();
    // Assert
    expect(result).toBe('john@test.com');
  });
  test('should return the correct age when data is valid', () => {
    // Arrange
    const user = new User('John', 'john@test.com', 25);
    // Act
    const result = user.getAge();
    // Assert
    expect(result).toBe(25);
  });
  test('should reject data when name is empty', () => {
    // Arrange
    const data = ['', 'a@b.com', 25];
    // Act
    const result = () => new User(...data);
    // Assert
    expect(result).toThrow('Name required');
  });
  test('should reject data when name contains only spaces', () => {
    // Arrange
    const data = ['  ', 'a@b.com', 25];
    // Act
    const result = () => new User(...data);
    // Assert
    expect(result).toThrow('Name required');
  });
  test('should reject data when email is malformed', () => {
    // Arrange
    const data = ['John', 'invalid', 25];
    // Act
    const result = () => new User(...data);
    // Assert
    expect(result).toThrow('Invalid email');
  });
  test('should reject data when email is empty', () => {
    // Arrange
    const data = ['John', '', 25];
    // Act
    const result = () => new User(...data);
    // Assert
    expect(result).toThrow('Invalid email');
  });
  test('should reject data when age is negative', () => {
    // Arrange
    const data = ['John', 'a@b.com', -1];
    // Act
    const result = () => new User(...data);
    // Assert
    expect(result).toThrow('Invalid age');
  });
  test('should reject data when age exceeds 150', () => {
    // Arrange
    const data = ['John', 'a@b.com', 151];
    // Act
    const result = () => new User(...data);
    // Assert
    expect(result).toThrow('Invalid age');
  });
});
