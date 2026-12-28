import PolicyPage from "../components/PolicyPage";

const intro = [
  "One of our main priorities at Crowning English is the privacy of our users' information. This document explains what information we collect from the website and how we use it.",
  "It applies only to our online activities and to information shared by visitors or collected on this website. It does not apply to information collected offline or through other channels.",
];

const sections = [
  {
    id: "consent",
    title: "Consent",
    paragraphs: [
      "By using our website, you are hereby deemed to be agreeing to our Privacy Policy and Terms.",
    ],
  },
  {
    id: "information-we-collect",
    title: "What information do we collect?",
    paragraphs: [
      "When we ask you to provide your personal information on the website, we will make it clear why you are being asked to provide it.",
      "If you contact us directly, we may collect additional information about you such as your name, email address, phone number, content of the communication and/or any attachments or other information you send us.",
      "When you open an account on our website, you will be required to provide some personal information such as your name, email address, photo, mobile number, Discord username, address, etc. In addition, we may subsequently request additional information on an as-needed basis with your permission. We do not share your information with anyone without your permission and maintain the confidentiality of information.",
    ],
  },
  {
    id: "passwords",
    title: "Confidentiality of personal passwords",
    paragraphs: [
      "The password that you will be asked to enter to log in when opening an account on our website is encrypted and stored securely in our database. As a result, we cannot see the original content of your password.",
      "To protect the privacy of your password, please never share it with anyone. If you think your password has been compromised by someone else, change it from the website immediately. If you somehow fail to change the password, contact our support.",
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    paragraphs: [
      "We use the information we collect from you in a number of ways, such as:",
    ],
    list: [
      "To display, manage and maintain information on our website",
      "To improve the browsing experience of our website",
      "To review how you use our website",
      "To develop new products, services and features",
      "To keep you updated on our new products or services and to communicate with you directly or indirectly regarding website marketing needs",
      "To email you directly",
      "To prevent any kind of unwanted online or offline fraud",
    ],
  },
  {
    id: "log-files",
    title: "Log files",
    paragraphs: [
      "Crowning English follows a standard method of using log files. When a visitor visits the website, this file stores the visitor log. All hosting companies do this and it is a part of the hosting service analysis.",
      "The information that log files store includes Internet Protocol (IP) address, browser type, Internet service provider, date and time, referring page, etc. They are not linked to any personally identifiable information. The purpose of this information is to analyze trends, administer the site, track users' movements on the website and gather demographic information.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    paragraphs: [
      "Like all other websites, the Crowning English website uses cookies. These cookies are used to store information including visitor preferences and website pages that the visitor has accessed or visited. The information is used to optimize users' experience by customizing the content of our web pages based on visitors' browser type and/or other information.",
    ],
  },
  {
    id: "children",
    title: "Privacy of children's information",
    paragraphs: [
      "Another part of our priority is to add protection for children when using the Internet. We encourage parents and guardians to participate in, monitor and guide their online activity.",
      "Crowning English does not knowingly collect any personally identifiable information from children under the age of thirteen (13). If you believe that your child has provided such information to our website, we strongly encourage you to contact us immediately and we will do our best to promptly delete such information from our records.",
    ],
  },
];

const PrivacyPolicy = () => (
  <PolicyPage
    title="Privacy Policy"
    intro={intro}
    sections={sections}
    closingTitle="Questions about your privacy?"
    closingText="If you have any questions or need more information about this policy, please do not hesitate to contact us."
  />
);

export default PrivacyPolicy;
