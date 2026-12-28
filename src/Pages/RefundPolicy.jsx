import PolicyPage from "../components/PolicyPage";

const intro = [
  "We want you to feel confident when you enrol. If a paid course is not right for you, you can ask for your money back within 30 days.",
];

const sections = [
  {
    id: "guarantee",
    title: "30-day money-back guarantee",
    paragraphs: [
      "Our paid courses come with a 30-day money-back guarantee. The 30 days start on the date you enrol in the course.",
      "To use the guarantee, send us your refund request before the 30 days are over.",
    ],
  },
  {
    id: "how-to-request",
    title: "How to request a refund",
    paragraphs: [
      "Contact our support team by WhatsApp, phone or email. So that we can find your payment, please include:",
    ],
    list: [
      "Your name and the email address or phone number on your account",
      "The name of the course",
      "The date you paid and the payment method you used",
      "The transaction ID, if you have it",
    ],
  },
  {
    id: "after-you-ask",
    title: "What happens next",
    paragraphs: [
      "We will check your enrolment and payment details, then contact you about your request and how the refund will be paid.",
      "We will never ask for your account password, card PIN or one-time code to give you a refund. Please do not share them with anyone.",
    ],
  },
  {
    id: "payment-problems",
    title: "Payment problems",
    paragraphs: [
      "If you were charged twice, or you paid but cannot see your course, contact support with your payment details. We will check the payment and help you put it right.",
    ],
  },
  {
    id: "exams-and-books",
    title: "Exams and books",
    paragraphs: [
      "The 30-day guarantee applies to paid courses. If you have a question about a refund for an exam or a book, please ask our support team before you pay.",
    ],
  },
];

const RefundPolicy = () => (
  <PolicyPage
    title="Refund Policy"
    intro={intro}
    sections={sections}
    closingTitle="Ready to request a refund?"
    closingText="Send us your details and we will take a look. Support is open every day from 10 AM to 10 PM."
  />
);

export default RefundPolicy;
