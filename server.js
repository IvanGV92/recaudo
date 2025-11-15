const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

// Utility function to generate random recaudo data
function getRandomRecaudo(errorChance = 0.2) {
  const data = {
    transactionId: Math.floor(Math.random() * 1000000000).toString(),
    customer: {
      id: `CUST${Math.floor(Math.random() * 1000)}`,
      name: `Cliente ${Math.floor(Math.random() * 100)}`,
      document: `CC${Math.floor(Math.random() * 99999999)}`
    },
    invoice: {
      invoiceId: `INV-${Date.now()}`,
      amount: Math.floor(Math.random() * 500000) + 10000,
      currency: "COP",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    },
    payment: {
      status: ["PAID", "PENDING", "FAILED"][Math.floor(Math.random() * 3)],
      method: ["TRANSFER", "CARD", "CASH"][Math.floor(Math.random() * 3)],
      paymentDate: new Date().toISOString(),
      reference: `REF${Math.floor(Math.random() * 999999)}`
    },
    channel: ["WEB", "APP", "OFFICE"][Math.floor(Math.random() * 3)],
    collector: ["Banco XYZ", "Pasarela ABC", "Caja Central"][Math.floor(Math.random() * 3)],
    fees: {
      serviceFee: Math.floor(Math.random() * 5000),
      tax: Math.floor(Math.random() * 10000)
    },
    audit: {
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  };

  // Introduce errors based on probability
  if (Math.random() < errorChance) {
    const errorType = Math.floor(Math.random() * 3);
    switch (errorType) {
      case 0: // Missing field
        delete data.customer.name;
        break;
      case 1: // Wrong type
        data.invoice.amount = "INVALID_AMOUNT";
        break;
      case 2: // Invalid value
        data.payment.status = "UNKNOWN_STATUS";
        break;
    }
  }

  return data;
}

// GET endpoint
app.get('/recaudo', (req, res) => {
  const errorRate = parseFloat(req.query.errorRate) || 0.0; // Allow dynamic error rate
  const count = parseInt(req.query.count) || 1; // Allow multiple records
  const results = Array.from({ length: count }, () => getRandomRecaudo(errorRate));
  res.json(results.length === 1 ? results[0] : results);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});