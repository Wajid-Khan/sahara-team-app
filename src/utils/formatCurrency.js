const formatCurrency = (amount) => {
    if (amount === null || amount === undefined || amount === '') {
        return 'Rs. 0.00';
    }

    const num = parseFloat(amount);

    // Handle NaN cases (if amount is not a number)
    if (isNaN(num)) {
        return 'Rs. 0.00';
    }

    // Format with commas and 2 decimal places
    return `Rs. ${num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
};

export default formatCurrency;