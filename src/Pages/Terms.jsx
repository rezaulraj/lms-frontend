import PolicyPage from "../components/PolicyPage";

// The organisation named in these terms.
const OWNER = "Trace Academy";

const linkClass =
  "font-semibold underline decoration-[#FFD62E] decoration-2 underline-offset-4 whitespace-nowrap";

const supportPhone = (
  <a href="tel:+8801325888939" className={linkClass}>
    +8801325888939
  </a>
);

const intro = [
  "These terms explain how you can use your account, courses and community on our platform. Please read them before you enrol.",
  "Last updated: August 2024",
];

const sections = [
  {
    id: "account",
    title: "Account and profile credentials",
    clauses: [
      "Your account credentials (username and password) are strictly personal to you and should not be shared with any other person or media. Sharing them may result in termination of your account at any time without notice, and you may no longer use the account.",
      "These courses are for a single user account, i.e. for the sole use of the purchaser. They cannot be shared with relatives or other people living in the same house or area.",
      "You can access these courses from only one device. Logging in to another device will log you out of the previous device.",
      `Correct information provided by you at the time of course enrollment or registration on the website is very important. ${OWNER} reserves the right to place any restrictions on your account if for any reason you do not provide correct information. Your information will be used in important documents such as your course certificate, job recommendation letter and any kind of communication, and cannot be customized or modified there. For example, your certificate will be generated with the name you use during enrollment.`,
      `Please refrain from providing any kind of fake information, such as a pseudonym, fake email address or fake mobile number. ${OWNER} reserves the right to reject the course enrollment request if this is done.`,
    ],
  },
  {
    id: "copyright",
    title: "Copyright and content distribution",
    clauses: [
      `Free or paid distribution of any course material (video, audio, image or any document) without permission from the ${OWNER} authority is strictly prohibited and punishable by law. If this is done, we reserve the right to take action as per the laws of Bangladesh.`,
      `Each paid video on the ${OWNER} platform contains the ${OWNER} registered logo as a watermark. In addition, ${OWNER} reserves the right to dynamically display the user's email ID in each video. The intellectual property right of the video belongs entirely to ${OWNER}. Whoever buys the course or video will only be allowed to watch the video and will not have personal intellectual property rights in any way. Therefore, the user will not have the right to free or paid distribution of that content. If this is done, ${OWNER} shall have the right to take action against the user in accordance with the laws of the People's Republic of Bangladesh.`,
      `It is a punishable offense to exchange or share any video, text or content related to ${OWNER} courses with anyone else, for money or for free, without written permission from the ${OWNER} authorities. This includes sharing on Google Drive, Facebook, YouTube, or any pen drive, CD, DVD or other medium. The ${OWNER} authority or its legal representative may take necessary action under the Copyright Act 2000, the Copyright Act 2005 Amendment (Section 84), the Digital Security Act 2018 (Section 19), or other cyber security or appropriate laws of the People's Republic of Bangladesh.`,
    ],
  },
  {
    id: "payment",
    title: "Payment",
    clauses: [
      <>
        You can make payment from our website through the online payment gateway
        using your preferred payment channel. You can also pay directly to{" "}
        {OWNER}&apos;s bKash merchant number (
        <a href="tel:+8801979985368" className={linkClass}>
          +8801979985368
        </a>
        ) or to {OWNER}&apos;s bank account. To pay by bank, call our support
        number, {supportPhone}, for the banking information and then make the
        payment. If you tell us who made the payment, we will check whether it
        has arrived in our bank account. {OWNER} will not be held responsible
        if anyone is cheated by paying through a different channel.
      </>,
      `${OWNER}'s decision on all payment related matters is final. Be sure to check the cost and medium of the course before making the payment.`,
      <>
        If you wish to purchase any of our courses from outside Bangladesh, you
        can pay via our online payment gateway with a VISA, Master or AMEX
        credit or debit card. You must first check with your local bank that
        foreign e-commerce purchase and the 3D Secure option are enabled on your
        card. If you want to pay directly through our bank account, contact our
        support center on WhatsApp at {supportPhone} to know the details. Please
        note that service delivery is not immediate, as we have to manually
        contact the bank authorities to verify. In that case it may take 3-4
        days, or more in some cases.
      </>,
    ],
  },
  {
    id: "support",
    title: "Support",
    clauses: [
      "During the course, there is a commitment to provide solutions to course related problems within a maximum of 24 hours. We are not obligated to provide solutions for device related problems.",
      "All our support will be operational from 10 AM to 10 PM.",
      "All support will be provided through private Discord channels. In some special cases, if a problem cannot be solved in writing, the solution can be given by calling, through a Discord audio channel, or through Google Meet or any other live meeting platform.",
    ],
  },
  {
    id: "conduct",
    title: "Code of conduct",
    clauses: [
      `Everyone in the course, from a beginner to an expert, will be evaluated equally, so everyone must respect each other and each other's comments. If anyone's activity in any way appears to be disrespecting or belittling a group member or admin, the ${OWNER} team may take action against them, and the decision of the ${OWNER} team shall be final.`,
      `Please refrain from personal attacks, political talk and violent speech of any kind in ${OWNER}'s support chat, group chat, Facebook group posts, comments, Facebook page or any communication or social media related to ${OWNER}. Any such activity may result in you being muted or banned from group chat and group membership, and in case of repetition your account may be terminated at any time.`,
      "Refrain from all types of promotional posts and spamming in group chats, Facebook group posts, comments, forums or Facebook pages. Any such activity will result in you being muted or banned from group chat and group membership, and your account may be terminated at any time in case of repetition.",
    ],
  },
  {
    id: "changes",
    title: "Modification of terms",
    clauses: [
      `If you accept any of the ${OWNER} platform services, or purchase any courses or content, you will be deemed to have accepted the above terms. The ${OWNER} authority reserves the right to change, modify or amend the Terms and Conditions at any time.`,
    ],
  },
];

const Terms = () => (
  <PolicyPage
    title="Terms & Conditions"
    intro={intro}
    sections={sections}
    closingTitle="Questions about these terms?"
    closingText="If anything here is unclear, ask us before you enrol. We are happy to explain."
  />
);

export default Terms;
