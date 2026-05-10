exports.handler = async (event) => {
  try {
    // Parse form data sent as JSON
    const data = JSON.parse(event.body || '{}');

    // Temporary test response
    console.log('Form received:', data);

    return {
      statusCode: 302,
      headers: {
        Location: '/success.html'
      }
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    };
  }
};