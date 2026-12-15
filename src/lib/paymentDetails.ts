// Single place to edit everything shown on /pay.

export const PAYMENT_DETAILS = {
  upi: {
    id: "loomian@idfcbank",
    payeeName: "Loomian Developers Private Limited",
  },
  bank: {
    accountName: "Loomian Developers Private Limited",
    accountNumber: "79070719538",
    ifsc: "IDFB0080675",
    swift: "IDFBINBBMUM",
    bankName: "IDFC FIRST",
    branch: "Kochi - Kakkanad Branch",
  },
  razorpayUrl: "https://razorpay.me/@loomian",
};

export const isConfigured = (value: string) => !!value && !value.includes("REPLACE_ME");
