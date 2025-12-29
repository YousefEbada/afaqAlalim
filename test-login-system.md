# Login System Test Guide

## Overview
This document outlines how to test the updated login system that properly handles role-based redirects and account verification.

## Test Scenarios

### 1. Test User Registration
1. Navigate to the registration page
2. Fill out the registration form with:
   - First Name: Test
   - Last Name: User
   - Birth Date: Any valid date
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
   - Role: Teacher (or Admin)
3. Click Register
4. Verify that you receive a success message about email verification

### 2. Test Login with Non-existent Account
1. Try to login with an email that doesn't exist
2. Expected behavior:
   - Should show alert: "❌ Account doesn't exist! Please register first."
   - Should automatically switch to registration mode
   - Should clear the form

### 3. Test Login with Unverified Email
1. Try to login with a registered but unverified email
2. Expected behavior:
   - Should show alert: "❌ Please verify your email before logging in. Check your inbox for the verification link."
   - Should not redirect anywhere

### 4. Test Login with Wrong Password
1. Try to login with correct email but wrong password
2. Expected behavior:
   - Should show alert: "❌ Invalid email or password"

### 5. Test Role-based Redirects (After Email Verification)
1. Create and verify a user with role "admin"
2. Login with admin credentials
3. Expected behavior:
   - Should redirect to "/admin/dashboard"
   - Should show alert: "✅ Welcome Admin! Redirecting to Admin Dashboard"

1. Create and verify a user with role "teacher"
2. Login with teacher credentials
3. Expected behavior:
   - Should redirect to "/teacher/board"
   - Should show alert: "✅ Welcome Teacher! Redirecting to Teacher Dashboard"

1. Create and verify a user with role "user"
2. Login with user credentials
3. Expected behavior:
   - Should redirect to "/"
   - Should show alert: "✅ Welcome! Redirecting to Home Page"

## Backend API Endpoints

### Login Endpoint
- **URL**: `POST /users/login`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Success Response**:
  ```json
  {
    "message": "Welcome Back [FirstName] [LastName]",
    "token": "jwt_token_here",
    "user": {
      "_id": "user_id",
      "firstName": "FirstName",
      "lastName": "LastName",
      "email": "user@example.com",
      "role": "admin|teacher|user",
      "isConfirmed": true
    },
    "isConfirmed": true
  }
  ```

### Error Responses
- **404**: User not found
- **401**: Invalid email or password
- **403**: Email not verified
- **500**: Server error

## Frontend Features

### Enhanced Error Handling
- Non-existent accounts automatically switch to registration mode
- Clear error messages for different scenarios
- Proper role-based redirects after successful login

### User Experience Improvements
- Immediate user data storage after login
- Role-specific welcome messages
- Automatic form clearing on mode switch

## Testing Checklist

- [ ] Registration works correctly
- [ ] Non-existent account shows proper error and switches to registration
- [ ] Unverified email shows verification message
- [ ] Wrong password shows invalid credentials message
- [ ] Admin login redirects to admin dashboard
- [ ] Teacher login redirects to teacher board
- [ ] User login redirects to home page
- [ ] All error messages are clear and helpful
- [ ] Form clears properly when switching modes
- [ ] Token is stored correctly in localStorage
- [ ] User data is stored in auth context

