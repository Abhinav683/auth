const API_MESSAGES = {
  USER: {
    ERRORS: {
      NOT_FOUND: 'User profile not found.',
      SUSPENDED: 'This user account has been suspended.',
      EMAIL_EXISTS: 'An account with this email already exists.',
      INVALID_PAYLOAD: 'No valid fields provided for modification.',
      ALL_FIELDS_REQUIRED: 'All fields are required.'
    },

    SUCCESS: {
      FETCHED: 'User profile retrieved successfully.',
      UPDATED: 'User profile updated successfully.',
      DELETED: 'User account permanently removed.'
    }
  },

  AUTH: {
    ERRORS: {
      SAME_PASSWORD: 'New password cannot be the same as the old password.',
      USER_EXIST:`User already exist with this email or phone`,
      UNAUTHORIZED: 'You must be logged in to access this resource.',
      FORBIDDEN: 'You do not have permission to perform this action.',
      INVALID_CREDENTIALS: 'Incorrect email or password.',
      PASSWORD_INCORRECT: 'Password is incorrect.',
      TOKEN_EXPIRED: 'Authentication token has expired.',
      TOKEN_INVALID: 'Invalid authentication token.',
      TOKEN_REQUIRED: 'Authentication token is required.'
    },

    SUCCESS: {
      LOGGED_IN: 'Logged in successfully.',
      LOGGED_OUT: 'Logged out successfully.',
      REGISTERED: 'Account created successfully.'
    }
  }
};

module.exports = { API_MESSAGES };