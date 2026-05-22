const API_MESSAGES = {
  USER: {
    ERRORS: {
      NOT_FOUND: 'User profile not found.',
      SUSPENDED: 'This user account has been suspended.',
      EMAIL_EXISTS: 'An account with this email already exists.',
      INVALID_PAYLOAD: 'No valid fields provided for modification.'
    },
    SUCCESS: {
      FETCHED: 'User profile retrieved successfully.',
      UPDATED: 'User profile updated successfully.',
      DELETED: 'User account permanently removed.'
    }
  },
  AUTH: {
    ERRORS: {
      UNAUTHORIZED: 'You must be logged in to access this resource.',
      FORBIDDEN: 'You do not have permission to perform this action.',
      INVALID_CREDENTIALS: 'Incorrect email or password.'
    },
    SUCCESS: {
      LOGGED_IN: 'Logged in successfully.',
      LOGGED_OUT: 'Logged out successfully.'
    }
  }
};

module.exports = { API_MESSAGES };