import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";

const verticalLines = [
  { left: "left-[94px]" },
  { left: "left-[154px]" },
  { left: "left-[214px]" },
  { left: "left-[274px]" },
  { left: "left-[334px]" },
  { left: "left-[394px]" },
  { left: "left-[454px]" },
  { left: "left-[514px]" },
  { left: "left-[574px]" },
  { left: "left-[634px]" },
  { left: "left-[694px]" },
  { left: "left-[754px]" },
  { left: "left-[814px]" },
  { left: "left-[874px]" },
  { left: "left-[934px]" },
  { left: "left-[994px]" },
  { left: "left-[1054px]" },
  { left: "left-[1114px]" },
  { left: "left-[1174px]" },
  { left: "left-[1234px]" },
  { left: "left-[1294px]" },
  { left: "left-[1354px]" },
  { left: "left-[1414px]" },
  { left: "left-[50px]" },
];

const verticalLinesExtra = [
  { top: "top-[4982px]", left: "left-[1054px]" },
  { top: "top-[4937px]", left: "left-[1114px]" },
  { top: "top-[5080px]", left: "left-[1174px]" },
  { top: "top-[5080px]", left: "left-[1234px]" },
  { top: "top-[5080px]", left: "left-[1294px]" },
  { top: "top-[5080px]", left: "left-[1354px]" },
  { top: "top-[5075px]", left: "left-[1414px]" },
];

const topLines = [
  { top: "top-[4819px]", left: "left-[94px]" },
  { top: "top-[4779px]", left: "left-[154px]" },
  { top: "top-[4813px]", left: "left-[214px]" },
  { top: "top-[4779px]", left: "left-[274px]" },
  { top: "top-[4811px]", left: "left-[334px]" },
  { top: "top-[4779px]", left: "left-[394px]" },
  { top: "top-[4808px]", left: "left-[454px]" },
  { top: "top-[4783px]", left: "left-[514px]" },
  { top: "top-[4810px]", left: "left-[574px]" },
  { top: "top-[4779px]", left: "left-[634px]" },
  { top: "top-[4797px]", left: "left-[694px]" },
  { top: "top-[4796px]", left: "left-[754px]" },
  { top: "top-[4779px]", left: "left-[814px]" },
  { top: "top-[4779px]", left: "left-[874px]" },
  { top: "top-[4812px]", left: "left-[934px]" },
  { top: "top-[4779px]", left: "left-[994px]" },
  { top: "top-[4779px]", left: "left-[1054px]" },
  { top: "top-[4811px]", left: "left-[1114px]" },
  { top: "top-[4780px]", left: "left-[1174px]" },
  { top: "top-[4780px]", left: "left-[1234px]" },
  { top: "top-[4792px]", left: "left-[1294px]" },
  { top: "top-[4780px]", left: "left-[1354px]" },
  { top: "top-[4833px]", left: "left-[1414px]" },
];

const horizontalLines = [
  { top: "top-[4948px]" },
  { top: "top-[5008px]" },
  { top: "top-[5068px]" },
  { top: "top-[5128px]" },
  { top: "top-[5188px]" },
  { top: "top-[5248px]" },
  { top: "top-[5308px]" },
  { top: "top-[5368px]" },
  { top: "top-[5428px]" },
  { top: "top-[5488px]" },
  { top: "top-[5548px]" },
  { top: "top-[5608px]" },
  { top: "top-[5668px]" },
  { top: "top-[5717px]" },
  { top: "top-[5760px]" },
];

const accreditationLogos = [
  { src: "/image-40.png", className: "mt-[27px] w-[253px] h-[84px] ml-[18px]" },
  { src: "/image-40-4.png", className: "mt-5 w-[221px] h-[97px] ml-[34px]" },
  {
    src: "/screenshot-2025-09-30-at-1-20-41-pm-1.png",
    className: "mt-[5px] w-[130px] h-32 ml-20",
  },
  { src: "/image-40-3.png", className: "mt-2.5 w-[215px] h-[118px] ml-[37px]" },
  {
    src: "/screenshot-2025-09-30-at-1-20-41-pm-2.png",
    className: "mt-[5px] w-[130px] h-32 ml-20",
  },
  {
    src: "/screenshot-2025-09-30-at-1-20-41-pm-3-1.png",
    className: "mt-2.5 w-[118px] h-[117px] ml-[86px]",
  },
];

const avatars = [
  { src: "/ellipse-8.png" },
  { src: "/ellipse-9.png" },
  { src: "/ellipse-10.png" },
  { src: "/ellipse-11.png" },
  { src: "/ellipse-12.png" },
];

const methodologyCards = [
  {
    title: "Agile Development",
    description:
      "Connect directly with top tech companies for internships, mentorship, and careers.",
    image: "/group-150.png",
    top: "top-[5215px]",
    left: "left-[93px]",
  },
  {
    title: "Continues Integration",
    description:
      "Learn modern DevOps practices with automated testing and deployment pipelines.",
    image: "/group-151.png",
    top: "top-[5203px]",
    left: "left-[537px]",
  },
  {
    title: "Team Collaboration",
    description:
      "Work in cross-functional teams using tools like Jira, Slack, and GitHub.",
    image: "/group-152.png",
    top: "top-[5215px]",
    left: "left-[952px]",
  },
];

const whyChooseFeatures = [
  {
    icon: "/image-62.png",
    title: "AI-Powered Learning",
    description:
      "Learn at your own pace with personalized AI-driven paths designed just for you.",
    top: "top-[67px]",
    left: "left-[790px]",
  },
  {
    icon: "/image-63.png",
    title: "Industry Partnerships",
    description:
      "Connect directly with top tech companies for internships, mentorship, and careers.",
    top: "top-[67px]",
    left: "left-[1124px]",
  },
  {
    icon: "/image-64.png",
    title: "Industry Recognition",
    description:
      "Earn certificates recognized by top tech companies and add credibility to your professional profile.",
    top: "top-[460px]",
    left: "left-[125px]",
  },
  {
    icon: "/image-65.png",
    title: "Guaranteed Outcomes",
    description:
      "95% of graduates land jobs within 6 months — or get their money back.",
    top: "top-[460px]",
    left: "left-[461px]",
  },
  {
    icon: "/image-66.png",
    title: "Project-Based Learning",
    description:
      "Build real-world projects that solve problems and showcase your skills.",
    top: "top-[460px]",
    left: "left-[791px]",
  },
  {
    icon: "/image-67.png",
    title: "Expert Mentorship",
    description:
      "Gain guidance from veterans with 10+ years of hands-on tech experience.",
    top: "top-[456px]",
    left: "left-[1124px]",
  },
];

const communityCards = [
  {
    title: "Expert Trainers",
    description:
      "Learn from real industry professionals with years of experience and practical knowledge.",
    icon: "/users--1--1.png",
    gradient:
      "bg-[linear-gradient(180deg,rgba(23,173,225,1)_0%,rgba(82,118,199,1)_100%)]",
    top: "top-[7228px]",
    left: "left-[391px]",
  },
  {
    title: "Global Community",
    description:
      "Connect, share, and grow with thousands of learners from around the world— exchange ideas, collaborate on goals, and be part of a supportive learning journey.",
    icon: "/users--1--2.png",
    gradient:
      "bg-[linear-gradient(180deg,rgba(136,113,181,1)_0%,rgba(98,97,168,1)_100%)]",
    top: "top-[6940px]",
    left: "left-[1069px]",
  },
];

const testimonialImages = [
  { src: "/rectangle-189.png", className: "w-[528px] h-[545px]" },
  { src: "/rectangle-190-1.png", className: "w-[202px] h-[545px]" },
  { src: "/rectangle-191-1.png", className: "w-[202px] h-[545px]" },
  { src: "/rectangle-192-1.png", className: "w-[202px] h-[545px]" },
  { src: "/rectangle-193-1.png", className: "w-[202px] h-[545px]" },
];

const testimonialNames = [
  { name: "William Harry", role: "Product Manager", left: "left-[570px]" },
  {
    name: "Vinod Kumar",
    role: "Software Developer",
    left: "left-[779px]",
    roleLeft: "left-[763px]",
  },
  {
    name: "Nayantara",
    role: "Software Developer",
    left: "left-[987px]",
    roleLeft: "left-[992px]",
  },
  {
    name: "Sofia",
    role: "Managing Director",
    left: "left-[1182px]",
    roleLeft: "left-[1217px]",
  },
];

const faqQuestions = [
  "Do I need any prior experience before starting a course?",
  "Do I need any prior experience before starting a course?",
  "Do I need any prior experience before starting a course?",
  "Do I need any prior experience before starting a course?",
  "Do I need any prior experience before starting a course?",
];

const footerSections = [
  {
    title: "Programs",
    links: [
      "Corporate Training",
      "Placement Guidance",
      "Mentorship Program",
      "Webinars",
    ],
  },
  {
    title: "Support",
    links: ["Contact Us", "Help Center", "FAQ"],
  },
  {
    title: "Policy",
    links: [
      "Terms and Conditions",
      "Cancellation and Refund Policy",
      "Shipping and Delivery Policy",
      "Privacy Policy",
    ],
  },
  {
    title: "Quick Links",
    links: ["Home", "Apply Now"],
  },
];

const socialIcons = [
  "/image-32.png",
  "/image-33.png",
  "/image-34.png",
  "/image-35.png",
  "/image-36.png",
];

const partnerLogos = [
  { src: "/image-40-3.png", className: "w-[109px] h-[60px]" },
  { src: "/image-40-4.png", className: "w-[138px] h-[60px]" },
  { src: "/image-75.png", className: "mt-px w-[161px] h-[59px]" },
  {
    src: "/screenshot-2025-09-30-at-1-20-41-pm-3-1.png",
    className: "mt-px w-[57px] h-[57px]",
  },
  {
    src: "/screenshot-2025-09-30-at-1-20-41-pm-1-1.png",
    className: "mt-1.5 w-[53px] h-[52px]",
  },
  {
    src: "/screenshot-2025-09-30-at-1-20-41-pm-2-1.png",
    className: "mt-1.5 w-[53px] h-[52px]",
  },
];

const verticalLinesSection2 = [
  { left: "left-[97px]" },
  { left: "left-[157px]" },
  { left: "left-[217px]" },
  { left: "left-[277px]" },
  { left: "left-[337px]" },
  { left: "left-[397px]" },
  { left: "left-[39px]" },
  { left: "left-[457px]" },
  { left: "left-[517px]" },
  { left: "left-[577px]" },
  { left: "left-[637px]" },
  { left: "left-[697px]" },
  { left: "left-[757px]" },
  { left: "left-[817px]" },
  { left: "left-[877px]" },
  { left: "left-[937px]" },
  { left: "left-[997px]" },
  { left: "left-[1057px]" },
  { left: "left-[1117px]" },
  { left: "left-[1177px]" },
  { left: "left-[1237px]" },
  { left: "left-[1297px]" },
  { left: "left-[1357px]" },
  { left: "left-[1417px]" },
];

const topLinesSection2 = [
  { top: "top-[1975px]", left: "left-[97px]" },
  { top: "top-[1935px]", left: "left-[157px]" },
  { top: "top-[1969px]", left: "left-[217px]" },
  { top: "top-[1935px]", left: "left-[277px]" },
  { top: "top-[1967px]", left: "left-[337px]" },
  { top: "top-[1935px]", left: "left-[397px]" },
  { top: "top-[1964px]", left: "left-[457px]" },
  { top: "top-[1939px]", left: "left-[517px]" },
  { top: "top-[1966px]", left: "left-[577px]" },
  { top: "top-[1935px]", left: "left-[637px]" },
  { top: "top-[1953px]", left: "left-[697px]" },
  { top: "top-[1952px]", left: "left-[757px]" },
  { top: "top-[1935px]", left: "left-[817px]" },
  { top: "top-[1935px]", left: "left-[877px]" },
  { top: "top-[1968px]", left: "left-[937px]" },
  { top: "top-[1935px]", left: "left-[997px]" },
  { top: "top-[1935px]", left: "left-[1057px]" },
  { top: "top-[1967px]", left: "left-[1117px]" },
  { top: "top-[1936px]", left: "left-[1177px]" },
  { top: "top-[1936px]", left: "left-[1237px]" },
  { top: "top-[1948px]", left: "left-[1297px]" },
  { top: "top-[1936px]", left: "left-[1357px]" },
  { top: "top-[1989px]", left: "left-[1417px]" },
];

const horizontalLinesSection2 = [
  { top: "top-[2104px]" },
  { top: "top-[2164px]" },
  { top: "top-[2224px]" },
  { top: "top-[2284px]" },
  { top: "top-[2344px]" },
  { top: "top-[2404px]" },
  { top: "top-[2464px]" },
  { top: "top-[2524px]" },
  { top: "top-[2584px]" },
  { top: "top-[2644px]" },
  { top: "top-[2704px]" },
  { top: "top-[2764px]" },
  { top: "top-[2824px]" },
];

const footerVerticalLines = Array.from({ length: 95 }, (_, i) => ({
  left: `left-[${15 + i * 15}px]`,
}));

const footerHorizontalLines = Array.from({ length: 41 }, (_, i) => ({
  top: `top-[${9636 + i * 15}px]`,
}));

export const SyntelliteLabs = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[1440px] min-h-[10271px] relative">
      {verticalLines.map((line, index) => (
        <img
          key={`vline-${index}`}
          className={`absolute top-[4861px] ${line.left} w-px h-[1024px] object-cover`}
          alt="Line"
          src="/line-61.svg"
        />
      ))}

      {verticalLinesExtra.map((line, index) => (
        <img
          key={`vline-extra-${index}`}
          className={`absolute ${line.top} ${line.left} w-px h-[1024px] object-cover`}
          alt="Line"
          src="/line-61.svg"
        />
      ))}

      {topLines.map((line, index) => (
        <img
          key={`topline-${index}`}
          className={`absolute ${line.top} ${line.left} w-px h-[100px] object-cover`}
          alt="Line"
          src="/line-121.svg"
        />
      ))}

      {horizontalLines.map((line, index) => (
        <img
          key={`hline-${index}`}
          className={`absolute ${line.top} left-[7px] w-[1433px] h-px object-cover`}
          alt="Line"
          src="/line-96.svg"
        />
      ))}

      <img
        className="absolute top-[5813px] left-[1084px] w-[356px] h-px object-cover"
        alt="Line"
        src="/line-142.svg"
      />

      <img
        className="absolute top-[5869px] left-[1174px] w-[266px] h-px object-cover"
        alt="Line"
        src="/line-143.svg"
      />

      <img
        className="absolute top-[5928px] left-[1270px] w-[169px] h-px object-cover"
        alt="Line"
        src="/line-144.svg"
      />

      <img
        className="absolute top-[5971px] left-[1367px] w-[73px] h-px object-cover"
        alt="Line"
        src="/line-145.svg"
      />

      <div className="absolute top-[3143px] left-[calc(50.00%_-_640px)] w-[693px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
        Unlock your Career potential
      </div>

      <img
        className="absolute top-[3105px] left-[34px] w-[75px] h-[75px] object-cover"
        alt="Open source"
        src="/open-source-1.png"
      />

      <div className="absolute top-[599px] left-0 w-[1440px] h-[425px] bg-[linear-gradient(90deg,rgba(240,243,246,1)_0%,rgba(170,219,238,1)_100%)]" />

      <div className="absolute top-[198px] left-[450px] w-[1153px] h-[695px] rounded-[576.5px/347.5px] shadow-[0px_4px_4px_#9d9d9d40] bg-[linear-gradient(131deg,rgba(159,213,237,1)_0%,rgba(147,208,236,1)_100%)]" />

      <svg className="absolute top-0 left-0 w-[1440px] h-[945px]" width="1440" height="945" viewBox="0 0 1440 945" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_d_742_492)">
          <path d="M63.7519 905.137L0 937V0H1537V237.625V382.361L1510.1 407.084C1499.57 416.772 1487.07 424.084 1473.46 428.526L1403.12 451.488L1286.05 477.411L1196.8 491.452L1081.46 504.954L984.097 515.215L884.992 526.556L849.639 530.877L804.433 535.197L764.443 542.218L719.817 550.319L686.782 558.42L648.531 567.601L605.063 580.562L563.914 592.983L519.288 610.265L475.821 629.707L436.99 648.069L387.148 675.612L347.158 700.995L318.18 721.517L285.145 744.74L260.224 764.722L234.433 787.404L208.643 810.086L173.289 837.089L118.231 873.273L63.7519 905.137Z" fill="url(#paint0_linear_742_492)"/>
        </g>
        <defs>
          <filter id="filter0_d_742_492" x="-4" y="0" width="1545" height="945" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="4"/>
            <feGaussianBlur stdDeviation="2"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0.693269 0 0 0 0 0.693269 0 0 0 0 0.693269 0 0 0 0.25 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_742_492"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_742_492" result="shape"/>
          </filter>
          <linearGradient id="paint0_linear_742_492" x1="21.8809" y1="20.0565" x2="550.036" y2="572.412" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E4ECF3"/>
            <stop offset="1" stop-color="#EFF2F2"/>
          </linearGradient>
        </defs>
      </svg>

      <svg className="absolute top-0 left-[171px] w-[1269px] h-[820px]" width="1269" height="820" viewBox="0 0 1269 820" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_d_742_493)">
          <path d="M6.93186 14.0072L7.76862 11.0989C9.23516 4.18103 15.3241 -0.779932 22.3956 -0.818412L206.493 -1.82018C226.907 -1.93126 245.794 8.97443 255.903 26.7097C257.552 29.6036 259.454 32.346 261.587 34.9049L273.456 49.1479L292.927 74.7218L314.911 100.92L329.602 115.964C333.202 119.652 337.082 123.055 341.207 126.144L373.325 150.196L397.821 166.414L415.408 177.641L431.11 186.998L456.862 198.849L468.796 203.215L478.846 207.582L492.664 212.572L515.904 219.433L532.863 224.423L551.078 228.166L568.037 230.037H583.739H600.07L615.144 228.166L630.847 224.423L650.946 219.433L665.393 213.819L686.12 206.334L713.757 196.354L735.112 189.493L752.071 182.631L778.451 174.523L808.6 166.414L833.096 160.8L852.568 158.305L875.179 155.81H900.303H926.056C933.802 155.602 949.547 155.311 950.552 155.81C951.557 156.309 971.07 157.681 980.701 158.305L1015.87 162.671L1047.28 169.533L1067.49 175.006C1072.43 176.345 1077.27 178.062 1081.95 180.142L1098.78 187.621L1125.16 199.473L1163.48 216.314L1186.83 227.91C1192.19 230.57 1197.3 233.705 1202.09 237.277L1225.03 254.363C1252.42 271.849 1269 302.1 1269 334.595V606.207C1269 615.47 1264.16 624.059 1256.23 628.852C1255.11 629.525 1254.05 630.281 1253.05 631.111L1239.48 642.339L1225.03 653.566L1201.16 667.913L1180.44 679.764L1159.71 692.863L1135.84 704.714L1110.09 717.189L1081.83 729.041L1050.42 741.516L1022.78 752.12L992.635 762.723L964.998 773.327L941.758 782.684L919.775 790.792L895.907 797.654L864.501 805.762L843.146 808.881L818.65 812H789.129H762.121L743.77 810.061C736.346 809.277 729.034 807.664 721.97 805.252L712.5 802.02L689.889 790.792L675.492 782.994C671.277 780.711 667.232 778.128 663.388 775.264L646.55 762.723L630.847 748.377L613.888 729.041L600.698 712.823L586.252 691.615L568.037 664.794L552.962 637.972L538.516 613.646L514.02 569.359L493.921 532.558L470.681 493.261L451.838 463.945L431.738 438.371L416.036 419.034L400.333 400.322L387.771 384.728L369.556 364.768L355.11 349.174L335.01 331.709L319.308 317.986L301.721 299.897L289.41 288.487C285.064 284.458 280.368 280.824 275.379 277.627L263.407 269.957L243.307 254.363L223.208 240.641L201.853 226.918L185.825 215.303C181.026 211.826 175.928 208.782 170.59 206.207L156.629 199.473L135.902 187.621L112.662 176.394L90.0501 164.543L68.0665 152.691L60.4064 147.717C54.6414 143.974 49.2777 139.646 44.4004 134.803L32.2646 122.751L25.5767 114.711C22.0862 110.515 18.9728 106.019 16.273 101.275C13.54 96.4735 11.2416 91.4372 9.40506 86.2263L7.76862 81.5831C5.27275 74.1474 4 66.3558 4 58.5124V50.3954V34.8015C4 27.7671 4.9869 20.7675 6.93186 14.0072Z" fill="url(#paint0_linear_742_493)"/>
        </g>
        <defs>
          <filter id="filter0_d_742_493" x="0" y="-1.82031" width="1273" height="821.82" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="4"/>
            <feGaussianBlur stdDeviation="2"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0.626983 0 0 0 0 0.626983 0 0 0 0 0.626983 0 0 0 0.25 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_742_493"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_742_493" result="shape"/>
          </filter>
          <linearGradient id="paint0_linear_742_493" x1="176" y1="72" x2="700.5" y2="713.5" gradientUnits="userSpaceOnUse">
            <stop stop-color="#97D3EB"/>
            <stop offset="1" stop-color="#F3F4F6"/>
          </linearGradient>
        </defs>
      </svg>

      <header className="absolute top-[54px] left-[41px] w-[1357px] h-[99px] bg-white rounded-[50px] shadow-[0px_4px_4px_#64646440,inset_0px_4px_4px_#7e7e7e40]" />

      <Card className="absolute top-[673px] left-[62px] w-[227px] h-[202px] bg-white rounded-[15px] shadow-[0px_4px_4px_#54545440]">
        <CardContent className="p-0">
          <img
            className="absolute top-[17px] left-[153px] w-8 h-[31px]"
            alt="Group"
            src="/group-161.png"
          />
        </CardContent>
      </Card>

      <svg className="absolute top-[673px] left-[313px] w-[235px] h-[210px]" width="235" height="210" viewBox="0 0 235 210" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_d_742_517)">
          <path d="M151 0C159.284 0 166 6.71573 166 15V45C166 53.2843 172.716 60 181 60H216C224.284 60 231 66.7157 231 75V187C231 195.284 224.284 202 216 202H19C10.7157 202 4 195.284 4 187V15C4 6.71573 10.7157 0 19 0H151Z" fill="white"/>
        </g>
        <defs>
          <filter id="filter0_d_742_517" x="0" y="0" width="235" height="210" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="4"/>
            <feGaussianBlur stdDeviation="2"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0.331731 0 0 0 0 0.331731 0 0 0 0 0.331731 0 0 0 0.25 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_742_517"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_742_517" result="shape"/>
          </filter>
        </defs>
      </svg>

      <div className="absolute top-[673px] left-[489px] w-[55px] h-[49px] bg-white rounded-[15px] shadow-[0px_4px_4px_#54545440]" />

      <div className="absolute top-[701px] left-[333px] w-[182px] h-[149px] flex flex-col">
        <div className="w-[135px] h-[35px] relative">
          {avatars.map((avatar, index) => (
            <img
              key={`avatar-${index}`}
              className={`absolute top-0 left-[${index * 25}px] w-[35px] h-[35px] border border-solid border-[#bdbdbd] object-cover`}
              alt="Ellipse"
              src={avatar.src}
            />
          ))}
        </div>

        <div className="ml-px h-[30px] mt-4 w-[97px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#4a484a] text-[32px] tracking-[0] leading-[30px]">
          7864+
        </div>

        <div className="ml-px w-[177px] h-[60px] mt-2 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#4a484a] text-base tracking-[0] leading-[30px]">
          Learners growing with
          <br />
          Inteloite Labs
        </div>
      </div>

      <img
        className="absolute top-[683px] left-[502px] w-[30px] h-[30px] object-cover"
        alt="Right up"
        src="/right-up-2.png"
      />

      <img
        className="absolute top-[493px] left-[326px] w-[206px] h-[53px]"
        alt="Image"
        src="/image-74.png"
      />

      <img
        className="absolute top-[850px] left-[585px] w-[133px] h-[133px] object-cover"
        alt="Curved arrow with"
        src="/curved-arrow-with-broken-line-2.png"
      />

      <section className="absolute top-[311px] left-[63px] w-[686px] h-[325px]">
        <div className="absolute top-0 left-0 w-[272px] h-[41px]">
          <div className="shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#f1f1f140] absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px]" />

          <div className="absolute top-3 left-12 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#4b484b] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Learn from top experts
          </div>
        </div>

        <h1 className="absolute top-[70px] left-0 w-[682px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#191819] text-[46px] tracking-[0] leading-[75px]">
          Learn Anywhere, Anytime Empower your Future
        </h1>

        <div className="absolute top-[241px] left-0.5 w-1 h-20 bg-[#4b484b]" />

        <p className="absolute top-[235px] left-7 w-[417px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#4a484a] text-xl tracking-[0] leading-[30px]">
          Join thousands of learns gaining new skills, advancing careers &amp;
          shaping a better tomorrow one lesson at a time.
        </p>
      </section>

      <img
        className="absolute top-[302px] left-[748px] w-[628px] h-[756px] object-cover"
        alt="Adobe express file"
        src="/adobe-express---file--4--1.png"
      />

      <section className="absolute top-[1050px] left-[72px] w-[1296px] h-[180px] rounded-[40px] bg-[linear-gradient(90deg,rgba(15,182,229,1)_0%,rgba(89,109,194,1)_100%)]">
        <div className="absolute top-[45px] left-[43px] w-[254px] h-[90px]">
          <h2 className="absolute top-0 left-0 w-[250px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-white text-[46px] tracking-[0] leading-[75px]">
            Download
          </h2>

          <p className="absolute top-[60px] left-0 w-[236px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-xl tracking-[0] leading-[30px]">
            Resources to the program
          </p>
        </div>
      </section>

      <section className="absolute top-[1350px] left-[calc(50.00%_-_648px)] w-full max-w-[1296px]">
        <div className="w-[272px] h-[41px]">
          <div className="shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#c3c3c340] absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px]" />

          <div className="absolute top-3 left-[45px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Verified &amp; Trusted Platform
          </div>
        </div>

        <h2
          className="absolute top-[61px] left-0 [font-family
:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px] whitespace-nowrap"
        >
          Accredited by
        </h2>

        <img
          className="absolute top-3 left-[367px] w-[76px] h-[76px] object-cover"
          alt="Sparkle"
          src="/sparkle-2.png"
        />

        <div className="absolute top-[61px] left-[805px] w-[565px] h-[70px]">
          <p className="absolute top-0 left-[calc(50.00%_-_282px)] w-[563px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
            Trusted and recognized by leading government bodies and industry
            organizations, ensuring credibility and quality you can rely on.
          </p>

          <img
            className="absolute top-[46px] left-[484px] w-[27px] h-4"
            alt="Vector"
            src="/vector-45.svg"
          />

          <img
            className="absolute top-[43px] left-[478px] w-[42px] h-[29px]"
            alt="Vector"
            src="/vector-46.svg"
          />
        </div>
      </section>

      <div className="absolute top-[1575px] left-[75px] flex gap-[120px]">
        {accreditationLogos.slice(0, 3).map((logo, index) => (
          <Card
            key={`accred-top-${index}`}
            className="w-[290px] h-[138px] bg-white rounded-[20px] border border-dashed border-[#ababab]"
          >
            <CardContent className="p-0 flex items-center justify-center h-full">
              <img
                className={logo.className + " object-cover"}
                alt="Image"
                src={logo.src}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="absolute top-[1782px] left-[246px] flex gap-[120px]">
        {accreditationLogos.slice(3).map((logo, index) => (
          <Card
            key={`accred-bottom-${index}`}
            className="w-[290px] h-[138px] bg-white rounded-[20px] border border-dashed border-[#ababab]"
          >
            <CardContent className="p-0 flex items-center justify-center h-full">
              <img
                className={logo.className + " object-cover"}
                alt="Screenshot"
                src={logo.src}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <img
        className="absolute top-[1416px] left-[591px] w-[166px] h-[166px] object-cover"
        alt="Right down"
        src="/right-arrow--2--1.png"
      />

      <section className="absolute top-[3067px] left-[calc(50.00%_-_640px)] w-full max-w-[1280px]">
        <div className="w-[272px] h-[41px]">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#aaaaaa40]" />

          <div className="absolute top-3 left-[65px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Career Advancement
          </div>
        </div>

        <img
          className="absolute top-[131px] left-[378px] w-[148px] h-[7px]"
          alt="Vector"
          src="/vector-18.svg"
        />

        <img
          className="absolute top-[139px] left-[426px] w-[115px] h-2"
          alt="Vector"
          src="/vector-19.svg"
        />

        <h2 className="absolute top-[76px] left-0 w-[693px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
          Unlock your Career potential
        </h2>

        <p className="absolute top-[158px] left-0 w-[667px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
          Get the credentials and opportunities you need to accelerate your
          career with our comprehensive certification program that opens doors
          to success.
        </p>
      </section>

      <img
        className="absolute top-[3244px] left-[771px] w-px h-[600px] object-cover"
        alt="Line"
        src="/line-103.svg"
      />

      <img
        className="absolute top-[3291px] left-[648px] w-[792px] h-px object-cover"
        alt="Line"
        src="/line-104.svg"
      />

      <img
        className="absolute top-[3693px] left-[648px] w-[792px] h-px object-cover"
        alt="Line"
        src="/line-104.svg"
      />

      <img
        className="absolute top-[3746px] left-[108px] w-px h-[600px] object-cover"
        alt="Line"
        src="/line-103.svg"
      />

      <img
        className="absolute top-[3746px] left-[692px] w-px h-[600px] object-cover"
        alt="Line"
        src="/line-103.svg"
      />

      <img
        className="absolute top-[3793px] left-0 w-[785px] h-px object-cover"
        alt="Line"
        src="/line-104.svg"
      />

      <img
        className="absolute top-[4195px] left-0 w-[785px] h-px object-cover"
        alt="Line"
        src="/line-104.svg"
      />

      <img
        className="absolute top-[3313px] left-[801px] w-[528px] h-[364px] border border-solid border-[#c3c3c3] object-cover"
        alt="Rectangle"
        src="/rectangle-214.png"
      />

      <Card className="absolute top-[3400px] left-[107px] w-[478px] h-[202px] rounded-[30px] shadow-[0px_4px_4px_#00000040] bg-[linear-gradient(180deg,rgba(85,140,241,1)_0%,rgba(64,168,234,1)_100%)]">
        <CardContent className="p-0">
          <div className="absolute top-[-5px] left-[6px] w-[472px] h-[202px] bg-white rounded-[30px] border border-solid border-[#f1f1f1]" />

          <svg className="absolute top-[-50px] left-0 w-[310px] h-[145px]" width="310" height="145" viewBox="0 0 310 145" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_704_1124)">
              <path d="M276 0C292.569 1.35295e-06 306 13.4315 306 30V42C306 58.5685 292.569 72 276 72H86.9785C87.0769 72.8959 87.1289 73.8064 87.1289 74.7285V95.9121C87.1289 97.1503 86.8779 98.376 86.3916 99.5146L86.0781 100.248C85.2484 102.191 83.6274 103.686 81.624 104.356C80.102 104.866 78.4556 104.865 76.9336 104.356C74.9302 103.686 73.3092 102.191 72.4795 100.248L71.6406 98.2861C71.5005 97.958 71.4287 97.6048 71.4287 97.248V86.335C71.4287 84.6152 68.958 84.3421 68.583 86.0205C68.2455 87.5315 66.0874 87.5179 65.7686 86.0029L65.0361 82.5205C64.7571 81.1948 63.3621 80.4292 62.0938 80.9053L59.4941 81.8809C57.7008 82.554 56.5127 84.2691 56.5127 86.1846V121.76C56.5126 125.339 55.7083 128.872 54.1582 132.099L53.4893 133.143C51.9494 135.546 49.2911 137 46.4365 137C44.8154 137 43.2291 136.529 41.8701 135.646L41.8125 135.608C40.1505 134.527 38.9125 132.906 38.3076 131.018L38.1514 130.53C37.8341 129.54 37.6729 128.506 37.6729 127.466V74.7285C37.6729 73.8064 37.7249 72.896 37.8232 72H34C17.4315 72 4 58.5685 4 42V30C4 13.4315 17.4315 1.36905e-07 34 0H276Z" fill="url(#paint0_linear_704_1124)"/>
            </g>
            <defs>
              <filter id="filter0_d_704_1124" x="0" y="0" width="310" height="145" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_704_1124"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_704_1124" result="shape"/>
              </filter>
              <linearGradient id="paint0_linear_704_1124" x1="155" y1="0" x2="155" y2="137" gradientUnits="userSpaceOnUse">
                <stop stop-color="#43A4EB"/>
                <stop offset="1" stop-color="#5C83F3"/>
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute top-[46px] left-[428px] w-[100px] h-[100px] bg-white rounded-[50px] border border-solid border-[#e0e0e0]" />

          <img
            className="absolute top-[78px] left-[458px] w-10 h-10 object-cover"
            alt="Image"
            src="/image copy.png"
          />

          <p className="absolute top-[56px] left-[92px] w-[330px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
            Receive an official internship certificate upon successful
            completion of your program with industry recognition.
          </p>

          <h3 className="absolute top-[-28px] left-[19px] w-[250px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-white text-2xl text-center tracking-[0] leading-[30px]">
            Internship Certificate
          </h3>
        </CardContent>
      </Card>

      <Card className="absolute top-[3919px] left-[828px] w-[478px] h-[202px] rounded-[30px] shadow-[0px_4px_4px_#00000040] bg-[linear-gradient(180deg,rgba(142,116,183,1)_0%,rgba(94,94,166,1)_100%)]">
        <CardContent className="p-0">
          <div className="absolute top-[-5px] left-[6px] w-[472px] h-[202px] bg-white rounded-[30px] border border-solid border-[#f1f1f1]" />

          <svg className="absolute top-[-50px] left-0 w-[310px] h-[145px]" width="310" height="145" viewBox="0 0 310 145" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_704_1098_second)">
              <path d="M276 0C292.569 1.35295e-06 306 13.4315 306 30V42C306 58.5685 292.569 72 276 72H86.9785C87.0769 72.8959 87.1289 73.8064 87.1289 74.7285V95.9121C87.1289 97.1503 86.8779 98.376 86.3916 99.5146L86.0781 100.248C85.2484 102.191 83.6274 103.686 81.624 104.356C80.102 104.866 78.4556 104.865 76.9336 104.356C74.9302 103.686 73.3092 102.191 72.4795 100.248L71.6406 98.2861C71.5005 97.958 71.4287 97.6048 71.4287 97.248V86.335C71.4287 84.6152 68.958 84.3421 68.583 86.0205C68.2455 87.5315 66.0874 87.5179 65.7686 86.0029L65.0361 82.5205C64.7571 81.1948 63.3621 80.4292 62.0938 80.9053L59.4941 81.8809C57.7008 82.554 56.5127 84.2691 56.5127 86.1846V121.76C56.5126 125.339 55.7083 128.872 54.1582 132.099L53.4893 133.143C51.9494 135.546 49.2911 137 46.4365 137C44.8154 137 43.2291 136.529 41.8701 135.646L41.8125 135.608C40.1505 134.527 38.9125 132.906 38.3076 131.018L38.1514 130.53C37.8341 129.54 37.6729 128.506 37.6729 127.466V74.7285C37.6729 73.8064 37.7249 72.896 37.8232 72H34C17.4315 72 4 58.5685 4 42V30C4 13.4315 17.4315 1.36905e-07 34 0H276Z" fill="url(#paint0_linear_704_1098_second)"/>
            </g>
            <defs>
              <filter id="filter0_d_704_1098_second" x="0" y="0" width="310" height="145" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_704_1098_second"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_704_1098_second" result="shape"/>
              </filter>
              <linearGradient id="paint0_linear_704_1098_second" x1="155" y1="0" x2="155" y2="137" gradientUnits="userSpaceOnUse">
                <stop stop-color="#43A4EB"/>
                <stop offset="1" stop-color="#5C83F3"/>
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute top-[46px] left-[428px] w-[100px] h-[100px] bg-white rounded-[50px] border border-solid border-[#b5b5b5]" />

          <img
            className="absolute top-[76px] left-[458px] w-10 h-10 object-cover"
            alt="Image"
            src="/image-69.png"
          />

          <p className="absolute top-[56px] left-[92px] w-[330px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
            Get a formal opportunity letter that opens doors to exclusive
            internship positions with our partner companies.
          </p>

          <h3 className="absolute top-[-28px] left-[19px] w-[250px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-white text-2xl text-center tracking-[0] leading-[30px]">
            Internship Letter
          </h3>
        </CardContent>
      </Card>

      <Card className="absolute top-[4432px] left-28 w-[478px] h-[202px] rounded-[30px] shadow-[0px_4px_4px_#00000040] bg-[linear-gradient(180deg,rgba(66,166,235,1)_0%,rgba(93,129,243,1)_100%)]">
        <CardContent className="p-0">
          <div className="absolute top-[-5px] left-[10px] w-[472px] h-[202px] bg-white rounded-[30px] border border-solid border-[#f1f1f1]" />

          <svg className="absolute top-[-50px] left-0 w-[310px] h-[145px]" width="310" height="145" viewBox="0 0 310 145" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_704_1124_third)">
              <path d="M276 0C292.569 1.35295e-06 306 13.4315 306 30V42C306 58.5685 292.569 72 276 72H86.9785C87.0769 72.8959 87.1289 73.8064 87.1289 74.7285V95.9121C87.1289 97.1503 86.8779 98.376 86.3916 99.5146L86.0781 100.248C85.2484 102.191 83.6274 103.686 81.624 104.356C80.102 104.866 78.4556 104.865 76.9336 104.356C74.9302 103.686 73.3092 102.191 72.4795 100.248L71.6406 98.2861C71.5005 97.958 71.4287 97.6048 71.4287 97.248V86.335C71.4287 84.6152 68.958 84.3421 68.583 86.0205C68.2455 87.5315 66.0874 87.5179 65.7686 86.0029L65.0361 82.5205C64.7571 81.1948 63.3621 80.4292 62.0938 80.9053L59.4941 81.8809C57.7008 82.554 56.5127 84.2691 56.5127 86.1846V121.76C56.5126 125.339 55.7083 128.872 54.1582 132.099L53.4893 133.143C51.9494 135.546 49.2911 137 46.4365 137C44.8154 137 43.2291 136.529 41.8701 135.646L41.8125 135.608C40.1505 134.527 38.9125 132.906 38.3076 131.018L38.1514 130.53C37.8341 129.54 37.6729 128.506 37.6729 127.466V74.7285C37.6729 73.8064 37.7249 72.896 37.8232 72H34C17.4315 72 4 58.5685 4 42V30C4 13.4315 17.4315 1.36905e-07 34 0H276Z" fill="url(#paint0_linear_704_1124_third)"/>
            </g>
            <defs>
              <filter id="filter0_d_704_1124_third" x="0" y="0" width="310" height="145" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_704_1124_third"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_704_1124_third" result="shape"/>
              </filter>
              <linearGradient id="paint0_linear_704_1124_third" x1="155" y1="0" x2="155" y2="137" gradientUnits="userSpaceOnUse">
                <stop stop-color="#43A4EB"/>
                <stop offset="1" stop-color="#5C83F3"/>
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute top-[46px] left-[432px] w-[100px] h-[100px] bg-white rounded-[50px] border border-solid border-[#aaaaaa]" />

          <img
            className="absolute top-[78px] left-[464px] w-10 h-10 object-cover"
            alt="Image"
            src="/image copy.png"
          />

          <p className="absolute top-[56px] left-[96px] w-[313px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
            Obtain a personalized letter of recommendation from industry experts
            to boost your career prospects significantly.
          </p>

          <h3 className="absolute top-[-29px] left-[11px] w-72 [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-white text-2xl text-center tracking-[0] leading-[30px]">
            Recommendation Letter
          </h3>
        </CardContent>
      </Card>

      <img
        className="absolute top-[3814px] left-[246px] w-[286px] h-[370px] border border-solid border-[#c5c4c4] object-cover"
        alt="Rectangle"
        src="/rectangle-215.png"
      />

      <img
        className="absolute top-[3657px] left-[1319px] w-[74px] h-[74px] object-cover"
        alt="Sparkle"
        src="/sparkle--2--2.png"
      />

      <img
        className="absolute top-[3757px] left-[71px] w-[74px] h-[74px] object-cover"
        alt="Sparkle"
        src="/sparkle--1--1.png"
      />

      <img
        className="absolute top-[4259px] left-[778px] w-px h-[600px] object-cover"
        alt="Line"
        src="/line-103.svg"
      />

      <img
        className="absolute top-[4306px] left-[655px] w-[785px] h-px object-cover"
        alt="Line"
        src="/line-104.svg"
      />

      <img
        className="absolute top-[4708px] left-[655px] w-[785px] h-px object-cover"
        alt="Line"
        src="/line-104.svg"
      />

      <img
        className="absolute top-[4327px] left-[916px] w-[286px] h-[370px] border border-solid border-[#c5c4c4] object-cover"
        alt="Rectangle"
        src="/rectangle-218.png"
      />

      <img
        className="absolute top-[4672px] left-[742px] w-[74px] h-[74px] object-cover"
        alt="Sparkle"
        src="/sparkle--2--2.png"
      />

      <img
        className="absolute top-[3637px] left-[1289px] w-[30px] h-[30px] object-cover"
        alt="Image"
        src="/image-73.png"
      />

      <img
        className="absolute top-[4147px] left-[631px] w-[30px] h-[30px] object-cover"
        alt="Image"
        src="/image-73.png"
      />

      <img
        className="absolute top-[4660px] left-[1303px] w-[30px] h-[30px] object-cover"
        alt="Image"
        src="/image-73.png"
      />

      <img
        className="absolute top-[3210px] left-[1355px] w-px h-[600px] object-cover"
        alt="Line"
        src="/line-103.svg"
      />

      <img
        className="absolute top-[4225px] left-[1362px] w-px h-[600px] object-cover"
        alt="Line"
        src="/line-103.svg"
      />

      <section className="absolute top-[4888px] left-[calc(50.00%_-_650px)] w-full max-w-[1280px]">
        <div className="w-[272px] h-[41px]">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#aaaaaa40]" />

          <div className="absolute top-3 left-[65px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Modern Methodology
          </div>
        </div>

        <h2 className="absolute top-[70px] left-0 [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
          Embracing Next-Gen
          <br />
          Development Practices
        </h2>

        <p className="absolute top-[81px] left-[calc(50.00%_+_80px)] w-[563px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
          We follow cutting-edge methodologies to manage our research projects,
          ensuring that you learn to work in a collaborative, iterative, and
          innovation-driven environment. This approach prepares you for the
          future of technology development.
        </p>

        <img
          className="absolute top-[97px] left-[597px] w-[76px] h-[76px] object-cover"
          alt="Sparkle"
          src="/sparkle-2.png"
        />

        <img
          className="absolute top-[124px] left-[326px] w-[183px] h-1"
          alt="Vector"
          src="/vector-20.svg"
        />

        <img
          className="absolute top-[130px] left-[355px] w-[131px] h-[7px]"
          alt="Vector"
          src="/vector-21.svg"
        />
      </section>

      {methodologyCards.map((card, index) => (
        <div
          key={`method-${index}`}
          className={`absolute ${card.top} ${card.left}`}
        >
          <img className="w-[399px] h-[375px]" alt="Group" src={card.image} />

          <h3
            className={`absolute ${index === 1 ? "top-[144px] left-[69px] w-[312px]" : "top-[70px] left-[40px] w-[266px]"} [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#6b6578] text-3xl text-center tracking-[0] leading-[30px]`}
          >
            {card.title}
          </h3>

          <p
            className={`absolute ${index === 1 ? "top-[224px] left-[78px] w-[294px]" : "top-[150px] left-[40px] w-[276px]"} [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-xl tracking-[0] leading-[30px]`}
          >
            {card.description}
          </p>
        </div>
      ))}

      <img
        className="absolute top-[5486px] left-[158px] w-[102px] h-[77px]"
        alt="Group"
        src="/group-153.png"
      />

      <img
        className="absolute top-[5476px] left-[1011px] w-[89px] h-[74px]"
        alt="Group"
        src="/group-155.png"
      />

      <img
        className="absolute top-[5053px] left-[652px] w-[130px] h-[130px] object-cover"
        alt="Curve arrow"
        src="/curve-arrow-1.png"
      />

      <img
        className="absolute top-[5256px] left-[587px] w-[91px] h-[62px]"
        alt="Group"
        src="/group-156.png"
      />

      {verticalLinesSection2.map((line, index) => (
        <img
          key={`vline2-${index}`}
          className={`absolute top-[2017px] ${line.left} w-px h-[1024px] object-cover`}
          alt="Line"
          src="/line-64.svg"
        />
      ))}

      {topLinesSection2.map((line, index) => (
        <img
          key={`topline2-${index}`}
          className={`absolute ${line.top} ${line.left} w-px h-[100px] object-cover`}
          alt="Line"
          src="/line-121.svg"
        />
      ))}

      {horizontalLinesSection2.map((line, index) => (
        <img
          key={`hline2-${index}`}
          className={`absolute ${line.top} left-2.5 w-[1430px] h-px object-cover`}
          alt="Line"
          src="/line-96.svg"
        />
      ))}

      <section className="absolute top-[2095px] left-[75px] w-[1385px] h-[742px]">
        <div className="absolute top-0 left-0 w-[567px] h-[310px] flex flex-col items-center">
          <div className="ml-[-295px] relative w-[272px] h-[41px]">
            <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#aaaaaa40]" />

            <div className="absolute top-3 left-[65px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
              Guaranteed Outcomes
            </div>
          </div>

          <h2 className="ml-[-204px] h-[150px] w-[355px] mt-[29px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
            Why Choose <br />
            Inteloite labs ?
          </h2>

          <p className="-ml-1 h-[90px] w-[563px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
            Our research fellowships and learning labs are designed to give you
            cutting-edge experience with the technologies and methodologies that
            define the future of tech.
          </p>
        </div>

        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Card
            key={`why-card-${index}`}
            className={`absolute ${index < 2 ? "top-0" : "top-[394px]"} ${index === 0 ? "left-[693px]" : index === 1 ? "left-[1026px]" : index === 2 ? "left-[27px]" : index === 3 ? "left-[360px]" : index === 4 ? "left-[693px]" : "left-[1026px]"} w-[249px] h-[348px]`}
          >
            <CardContent className="p-0">
              <div className="absolute top-0 left-0 w-[238px] h-[337px] rounded-[30px] bg-[linear-gradient(180deg,rgba(93,94,166,1)_0%,rgba(149,119,185,1)_100%)]" />

              <div className="absolute top-[11px] left-[11px] w-[238px] h-[337px] bg-white rounded-[30px] shadow-[4px_4px_4px_#00000040]" />
            </CardContent>
          </Card>
        ))}

        <img
          className="absolute top-[124px] left-[135px] w-[103px] h-1.5"
          alt="Vector"
          src="/vector-35.svg"
        />

        <img
          className="absolute top-[129px] left-[168px] w-[100px] h-2.5"
          alt="Vector"
          src="/vector-17.svg"
        />

        <img
          className="absolute top-[92px] left-[402px] w-[76px] h-[76px] object-cover"
          alt="Sparkle"
          src="/sparkle--1--1.png"
        />

        <img
          className="absolute top-[277px] left-[495px] w-32 h-32 object-cover"
          alt="Right arrow"
          src="/right-arrow--2--1.png"
        />

        {whyChooseFeatures.map((feature, index) => (
          <div
            key={`feature-${index}`}
            className={`absolute ${feature.top} ${feature.left}`}
          >
            <img
              className="w-[50px] h-[50px] object-cover"
              alt="Image"
              src={feature.icon}
            />

            <div
              className={`absolute ${index < 2 ? "top-[95px] left-[-86px]" : "top-[95px] left-[-83px]"} w-[241px] h-[132px] flex flex-col gap-3`}
            >
              <h3 className="ml-3 w-[215px] h-[30px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#3a3740] text-xl text-center tracking-[0] leading-[30px]">
                {feature.title}
              </h3>

              <p className="w-[237px] h-[90px] [font-family:'Source_Sans_Pro',Helvetica] font-normal text-[#6b6577] text-base text-center tracking-[0] leading-[30px]">
                {feature.description}
              </p>
            </div>
          </div>
        ))}

        <img
          className="absolute top-[419px] left-[556px] w-8 h-[31px]"
          alt="Group"
          src="/group-149.png"
        />

        <img
          className="absolute top-[297px] left-[1204px] w-[161px] h-[181px] object-cover"
          alt="Curve arrow"
          src="/curve-arrow-1.png"
        />
      </section>

      <img
        className="absolute top-[2873px] left-0 w-[1420px] h-px object-cover"
        alt="Line"
        src="/line-96.svg"
      />

      <section className="absolute top-[5799px] left-[calc(50.00%_-_639px)] w-full max-w-[1280px]">
        <div className="w-[272px] h-[41px]">
          <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#aaaaaa40]" />

          <div className="absolute top-3 left-[34px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
            Enhanced learning Experience
          </div>
        </div>

        <div className="absolute top-[45px] left-[38px] w-[631px] h-[111px]">
          <h2 className="absolute top-[26px] left-[calc(50.00%_-_273px)] w-[586px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
            Learning become focused
          </h2>

          <img
            className="absolute top-[58px] left-[416px] w-[206px] h-[53px]"
            alt="Image"
            src="/image-76.png"
          />

          <img
            className="absolute top-0 left-0 w-[86px] h-[86px] object-cover"
            alt="Mortarboard"
            src="/mortarboard-2.png"
          />
        </div>

        <p className="absolute top-[152px] left-[1px] w-[580px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
          Inteloite Labs helps you focus on learning with our innovative
          approach and cutting-edge tools
        </p>
      </section>

      <img
        className="absolute top-[2144px] left-[1439px] w-px h-[1024px] object-cover"
        alt="Line"
        src="/line-97.svg"
      />

      <img
        className="absolute top-[2062px] left-[1439px] w-px h-[100px] object-cover"
        alt="Line"
        src="/line-121.svg"
      />

      <Tabs
        defaultValue="track"
        className="absolute top-[6049px] left-[81px] w-[929px]"
      >
        <TabsList className="h-[66px] bg-[#ffffff33] rounded-[15px] border border-dashed border-[#b3b3b3] w-full p-3 gap-[5px]">
          <TabsTrigger
            value="track"
            className="w-[209px] h-[42px] rounded-[10px] data-[state=active]:bg-[linear-gradient(90deg,rgba(65,166,234,1)_0%,rgba(92,130,243,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#cdcdcd] data-[state=inactive]:text-black [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            Track Your Progress
          </TabsTrigger>
          <TabsTrigger
            value="focused"
            className="w-[209px] h-[42px] rounded-[10px] data-[state=active]:bg-[linear-gradient(90deg,rgba(65,166,234,1)_0%,rgba(92,130,243,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#cdcdcd] data-[state=inactive]:text-black [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            Focused Learning
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="w-[209px] h-[42px] rounded-[10px] data-[state=active]:bg-[linear-gradient(90deg,rgba(65,166,234,1)_0%,rgba(92,130,243,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#cdcdcd] data-[state=inactive]:text-black [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            Premium Resources
          </TabsTrigger>
          <TabsTrigger
            value="details"
            className="w-[209px] h-[42px] rounded-[10px] data-[state=active]:bg-[linear-gradient(90deg,rgba(65,166,234,1)_0%,rgba(92,130,243,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#cdcdcd] data-[state=inactive]:text-black [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            Structured Details
          </TabsTrigger>
        </TabsList>

        <TabsContent value="track" className="mt-[52px]">
          <Card className="w-[921px] h-[577px] bg-[#ffffff33] rounded-[15px] border border-dashed border-[#b3b3b3]">
            <CardContent className="p-7">
              <img
                className="w-full h-[520px] rounded-[15px] object-cover"
                alt="Rectangle"
                src="/rectangle-228.png"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="absolute top-[6167px] left-[1050px] w-[310px] h-[331px]">
        <img
          className="absolute top-0 left-0 w-[308px] h-[331px] object-cover"
          alt="Vecteezy a lined"
          src="/vecteezy-a-lined-note-paper-covered-with-transparent-tape-on-a-y.png"
        />

        <p className="absolute top-[106px] left-7 w-[251px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-base text-center tracking-[0] leading-[30px]">
          Monitor your learning journey with our intuitive progress tracking
          system &amp; detailed analytics.
        </p>
      </div>

      <img
        className="absolute top-[6470px] left-[953px] w-[177px] h-[177px] object-cover"
        alt="Right arrow"
        src="/right-arrow--2--1.png"
      />

      <img
        className="absolute top-[6744px] left-0 w-[1440px] h-[1000px]"
        alt="Group"
        src="/group-124.png"
      />

      <section className="absolute top-[6933px] left-14 w-[565px] h-[246px] flex flex-col items-center gap-1.5">
        <h2 className="ml-[-135px] h-[150px] w-[422px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
          Why Thousands of <br />
          Learners Trust Us
        </h2>

        <p className="-ml-1 h-[90px] w-[561px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-lg tracking-[0] leading-[30px]">
          Join a growing community of learners gaining real skills through
          expert-led, high-qualitycourses — built with care, trust, and
          transparency.
        </p>
      </section>

      <img
        className="absolute top-[7228px] left-12 w-[327px] h-[604px] rounded-[10px] object-cover"
        alt="Rectangle"
        src="/rectangle-190.png"
      />

      <img
        className="absolute top-[7560px] left-[726px] w-[327px] h-[272px] rounded-[10px] object-cover"
        alt="Rectangle"
        src="/rectangle-191.png"
      />

      <img
        className="absolute top-[7560px] left-[1065px] w-[327px] h-[272px] rounded-[10px] object-cover"
        alt="Rectangle"
        src="/rectangle-192.png"
      />

      <img
        className="absolute top-[6940px] left-[726px] w-[327px] h-[604px] rounded-[10px] object-cover"
        alt="Rectangle"
        src="/rectangle-193.png"
      />

      {communityCards.map((card, index) => (
        <Card
          key={`community-${index}`}
          className={`absolute ${card.top} ${card.left} w-[323px] h-[596px]`}
        >
          <CardContent className="p-0">
            <div className="absolute top-0 left-0 w-[319px] h-[596px] bg-white rounded-[10px] shadow-[0px_4px_4px_#00000040]" />

            <img
              className={`absolute ${index === 0 ? "top-[71px] -left-1" : "top-[75px] -left-1"} w-[244px] h-[140px]`}
              alt="Rectangle"
              src={index === 0 ? "/rectangle-186.svg" : "/rectangle-187.svg"}
            />

            <div
              className={`absolute ${index === 0 ? "top-[87px]" : "top-[91px]"} left-[110px] w-[100px] h-[100px] rounded-[50px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#fff6f640] ${card.gradient}`}
            />

            <img
              className={`absolute ${index === 0 ? "top-28" : "top-[116px]"} left-[135px] w-[50px] h-[50px] object-cover`}
              alt="Users"
              src={card.icon}
            />

            <h3
              className={`absolute ${index === 0 ? "top-[269px]" : "top-[273px]"} left-[3px] w-[314px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#6b6577] text-2xl text-center tracking-[0] leading-[30px]`}
            >
              {card.title}
            </h3>

            <p
              className={`absolute ${index === 0 ? "top-[332px] left-[33px]" : "top-[335px] left-[30px]"} w-[259px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-${index === 0 ? "gray-600" : "labssyntellitecomriver-bed"} text-base text-center tracking-[0] leading-6`}
            >
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}

      <img
        className="absolute top-[6896px] left-[482px] w-[74px] h-[74px] object-cover"
        alt="Sparkle"
        src="/sparkle--2--2.png"
      />

      <img
        className="absolute top-[7059px] left-[304px] w-[159px] h-[11px]"
        alt="Vector"
        src="/vector-34.svg"
      />

      <img
        className="absolute top-[7065px] left-[363px] w-[137px] h-2.5"
        alt="Vector"
        src="/vector-35.svg"
      />

      <img
        className="absolute top-[7169px] left-[337px] w-[129px] h-[129px] object-cover"
        alt="Up arrow"
        src="/up-arrow-1.png"
      />

      <img
        className="absolute top-[6967px] left-[1316px] w-[45px] h-[39px]"
        alt="Group"
        src="/group-162.png"
      />

      <section className="absolute top-[7972px] left-[calc(50.00%_-_668px)] w-full max-w-[1296px]">
        <div className="w-[272px] h-[41px] flex justify-center">
          <div className="w-[272px] h-[41px] ml-0.5 relative">
            <div className="absolute top-0 left-0 w-[270px] h-[41px] bg-[#ffffff33] rounded-[20px] shadow-[0px_4px_4px_#00000040,inset_0px_4px_4px_#aaaaaa40]" />

            <div className="absolute top-3 left-[86px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
              Our Stories
            </div>
          </div>
        </div>

        <h2 className="absolute top-[77px] left-0 w-[877px] [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px]">
          Stories from Our Successful Learners
        </h2>

        <p className="absolute top-[152px] left-0 w-[738px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
          We follow cutting-edge methodologies to manage our research projects,
          ensuring that you learn to work in a collaborative, iterative, and
          innovation-driven environment.
        </p>

        <img
          className="absolute top-[129px] left-[492px] w-[228px] h-2.5"
          alt="Vector"
          src="/vector-47.svg"
        />

        <img
          className="absolute top-[142px] left-[507px] w-[182px] h-1.5"
          alt="Vector"
          src="/vector-48.svg"
        />

        <img
          className="absolute top-[21px] left-[901px] w-[79px] h-[79px] object-cover"
          alt="Sparkle"
          src="/sparkle-2.png"
        />

        <img
          className="absolute top-[144px] left-[741px] w-[132px] h-[132px] object-cover"
          alt="Curve arrow"
          src="/curve-arrow-3.png"
        />
      </section>

      <div className="absolute top-[8260px] left-12 flex gap-1">
        {testimonialImages.map((img, index) => (
          <img
            key={`testimonial-${index}`}
            className={`${img.className} rounded-[10px] object-cover`}
            alt="Rectangle"
            src={img.src}
          />
        ))}
      </div>

      {testimonialNames.map((person, index) => (
        <React.Fragment key={`person-${index}`}>
          <div
            className={`absolute top-[8627px] ${person.left} w-[284px] -rotate-90 [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-white text-[32px] tracking-[0] leading-[30px] whitespace-nowrap`}
          >
            {person.name}
          </div>

          <div
            className={`absolute ${person.roleLeft ? `top-[${index === 1 ? "8576px" : "8596px"}] ${person.roleLeft}` : `top-[8627px] ${person.left.replace(person.left.match(/\d+/)[0], String(Number(person.left.match(/\d+/)[0]) + 35))}`} w-[${index === 1 ? "386px" : index === 2 ? "345px" : "284px"}] -rotate-90 [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-[32px] tracking-[0] leading-[30px] whitespace-nowrap`}
          >
            {person.role}
          </div>
        </React.Fragment>
      ))}

      <Card className="absolute top-[8656px] left-[71px] w-[490px] h-32">
        <CardContent className="p-0">
          <div className="absolute top-0 left-0 w-[486px] h-32 bg-[#ffffff33] rounded-[10px] shadow-[0px_4px_4px_#00000040] backdrop-blur-[10px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(10px)_brightness(100%)]" />

          <h3 className="absolute top-[49px] left-[19px] w-[221px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-white text-[32px] tracking-[0] leading-[30px] whitespace-nowrap">
            Angel Smith
          </h3>

          <p className="absolute top-[87px] left-[19px] w-[264px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-[32px] tracking-[0] leading-[30px] whitespace-nowrap">
            UI/UX Designer
          </p>

          <img
            className="absolute top-[49px] left-[374px] w-10 h-10 object-cover"
            alt="Play button"
            src="/play-button-1.png"
          />
        </CardContent>
      </Card>

      <img
        className="absolute top-[8783px] left-[1367px] w-10 h-[31px]"
        alt="Vector"
        src="/vector-41.svg"
      />

      <img
        className="absolute top-[8806px] left-[1361px] w-[51px] h-[21px]"
        alt="Vector"
        src="/vector-42.svg"
      />

      <section className="absolute top-[8941px] left-[calc(50.00%_-_668px)] w-[650px] h-[135px] flex flex-col">
        <h2 className="-ml-1 h-[75px] w-[646px] self-center [font-family:'Luckiest_Guy',Helvetica] font-normal text-[#3a3740] text-[46px] tracking-[0] leading-[75px] whitespace-nowrap">
          Frequently Asked Questions
        </h2>

        <p className="w-[574px] h-[60px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
          Got questions? We&#39;ve answered the most common ones to help you get
          started confidently.
        </p>
      </section>

      <img
        className="absolute top-[8993px] left-[107px] w-[164px] h-[11px]"
        alt="Vector"
        src="/vector-49.svg"
      />

      <img
        className="absolute top-[9002px] left-[76px] w-[95px] h-[5px]"
        alt="Vector"
        src="/vector-50.svg"
      />

      <img
        className="absolute top-[8869px] left-[679px] w-[110px] h-[110px] object-cover"
        alt="Faq"
        src="/faq--1--1.png"
      />

      <Tabs
        defaultValue="general"
        className="absolute top-[9123px] left-[52px]"
      >
        <TabsList className="h-[46px] bg-transparent gap-[23px]">
          <TabsTrigger
            value="general"
            className="w-[141px] h-[45px] rounded-[30px] shadow-[0px_4px_4px_#00000040] data-[state=active]:bg-[linear-gradient(90deg,rgba(67,163,235,1)_0%,rgba(89,134,242,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#c6c5cb] data-[state=inactive]:text-[#6b6578] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            General
          </TabsTrigger>
          <TabsTrigger
            value="internship"
            className="w-[141px] h-[46px] rounded-[30px] data-[state=active]:bg-[linear-gradient(90deg,rgba(67,163,235,1)_0%,rgba(89,134,242,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#c6c5cb] data-[state=inactive]:text-[#6b6578] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            Internship
          </TabsTrigger>
          <TabsTrigger
            value="placement"
            className="w-[141px] h-[46px] rounded-[30px] data-[state=active]:bg-[linear-gradient(90deg,rgba(67,163,235,1)_0%,rgba(89,134,242,1)_100%)] data-[state=active]:text-white data-[state=inactive]:border data-[state=inactive]:border-solid data-[state=inactive]:border-[#c6c5cb] data-[state=inactive]:text-[#6b6578] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-base text-center tracking-[0] leading-[30px]"
          >
            Placement
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-[60px]">
          <Accordion type="single" collapsible className="w-[657px]">
            {faqQuestions.map((question, index) => (
              <AccordionItem
                key={`faq-${index}`}
                value={`item-${index}`}
                className="border-none mb-[13px]"
              >
                <AccordionTrigger className="w-[657px] h-[52px] rounded-[10px] border border-solid border-[#b3b3b3] px-[22px] hover:no-underline [&[data-state=open]>img]:rotate-180">
                  <span className="[font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-base tracking-[0] leading-5">
                    {question}
                  </span>
                  <img
                    className="w-[30px] h-[30px] object-cover transition-transform duration-200"
                    alt="Image"
                    src="/image-51.png"
                  />
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-[22px] py-4">
                    <p className="[font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6578] text-base tracking-[0] leading-5">
                      Answer content goes here
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      </Tabs>

      <img
        className="absolute top-[9046px] left-[513px] w-[134px] h-[134px] object-cover"
        alt="Right arrow"
        src="/right-arrow--2--1.png"
      />

      <Card className="absolute top-[9227px] left-[758px] w-[630px] h-[314px] bg-white rounded-[30px] border-2 border-dashed border-[#989898]">
        <CardContent className="p-0">
          <h3 className="absolute top-[75px] left-[22px] w-[273px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#3a3740] text-3xl tracking-[0] leading-[30px]">
            Still Got Questions
          </h3>

          <p className="absolute top-[124px] left-[22px] w-[490px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#6b6577] text-lg tracking-[0] leading-[30px]">
            Get in touch with our support team for personalized assistance.
          </p>

          <Button className="absolute top-[203px] left-[22px] w-[141px] h-[46px] rounded-[30px] shadow-[0px_4px_4px_#00000040] bg-[linear-gradient(180deg,rgba(70,160,236,1)_0%,rgba(88,136,242,1)_100%)] [font-family:'Museo_Sans_Rounded-900',Helvetica] text-white text-lg leading-[normal] font-normal tracking-[0] h-auto">
            Contact
          </Button>

          <img
            className="absolute top-[29px] left-[526px] w-[71px] h-[71px] object-cover"
            alt="Question"
            src="/question-1.png"
          />
        </CardContent>
      </Card>

      <img
        className="absolute top-[301px] left-[1180px] w-[136px] h-[136px] object-cover"
        alt="Skill development"
        src="/skill-development-1.png"
      />

      <img
        className="absolute top-[9681px] left-0 w-[1440px] h-px object-cover"
        alt="Line"
        src="/line-151.svg"
      />

      <img
        className="absolute top-[9682px] left-px w-px h-[589px] object-cover"
        alt="Line"
        src="/line-190.svg"
      />

      <footer className="absolute top-[9637px] left-0 w-[1440px] h-[634px]">
        <div
          className="w-[1440px] h-[634px] relative bg-white"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(147, 197, 253, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(147, 197, 253, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '15px 15px'
          }}
        >
          <p className="absolute top-[578px] left-[calc(50.00%_-_166px)] [font-family:'Inter',Helvetica] font-normal text-black text-sm tracking-[0] leading-[50px] whitespace-nowrap z-10">
            © 2025 Inteloite Technologies. All rights reserved.
          </p>

          {footerSections.map((section, index) => (
            <nav
              key={`footer-section-${index}`}
              className={`absolute top-[113px] ${index === 0 ? "left-[443px]" : index === 1 ? "left-[680px]" : index === 2 ? "left-[900px]" : "left-[1205px]"} flex z-10`}
            >
              <div
                className={`${index === 0 ? "w-[137px] h-[257px]" : index === 1 ? "w-[70px] h-[251px]" : index === 2 ? "w-[182px] h-[251px]" : "w-20 h-[201px]"} [font-family:'Source_Sans_Pro',Helvetica] font-normal text-black text-base tracking-[0] leading-4`}
              >
                <span className="font-semibold leading-[50px]">
                  {section.title}
                  <br />
                </span>

                <span className="text-sm leading-[50px]">
                  {section.links.map((link, linkIndex) => (
                    <React.Fragment key={`link-${linkIndex}`}>
                      {link}
                      {linkIndex < section.links.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
              </div>
            </nav>
          ))}

          <div className="absolute top-[453px] left-[87px] w-[173px] h-[25px] flex gap-3 z-10">
            {socialIcons.map((icon, index) => (
              <img
                key={`social-${index}`}
                className="w-[25px] h-[25px] object-cover"
                alt="Image"
                src={icon}
              />
            ))}
          </div>

          <div className="absolute top-[486px] left-[calc(50.00%_-_348px)] w-[696px] h-[60px] flex gap-[25px] z-10">
            {partnerLogos.map((logo, index) => (
              <img
                key={`partner-${index}`}
                className={logo.className + " object-cover"}
                alt={
                  index === 3 || index === 4 || index === 5
                    ? "Screenshot"
                    : "Image"
                }
                src={logo.src}
              />
            ))}
          </div>

          <img
            className="absolute top-[450px] left-[1075px] w-[340px] h-9 object-cover z-10"
            alt="Bold ideas black"
            src="/bold-ideas-black-1.png"
          />
        </div>
      </footer>

      <img
        className="absolute top-[10205px] left-0 w-[1440px] h-2.5"
        alt="Line"
        src="/line-7.svg"
      />

      <div className="absolute top-[1104px] left-[402px] w-[282px] h-[70px]">
        <Button className="absolute top-0 left-0 w-[280px] h-[70px] bg-white rounded-[45px] shadow-[0px_4px_4px_#81818140,inset_0px_4px_4px_#c3c3c340] h-auto">
          <span className="bg-[linear-gradient(90deg,rgba(17,180,228,1)_0%,rgba(87,112,195,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-transparent text-lg tracking-[0] leading-[30px]">
            Program Curriculum
          </span>
          <img
            className="w-[25px] h-[25px] ml-2 object-cover"
            alt="Download"
            src="/download--1--3.png"
          />
        </Button>
      </div>

      <div className="absolute top-[1104px] left-[722px] w-[282px] h-[70px]">
        <Button className="absolute top-0 left-0 w-[280px] h-[70px] bg-white rounded-[45px] shadow-[0px_4px_4px_#81818140,inset_0px_4px_4px_#c3c3c340] h-auto">
          <span className="bg-[linear-gradient(126deg,rgba(29,169,223,1)_0%,rgba(85,114,196,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-transparent text-lg tracking-[0] leading-[30px]">
            RoadMap
          </span>
          <img
            className="w-[25px] h-[25px] ml-2 object-cover"
            alt="Download"
            src="/download--1--3.png"
          />
        </Button>
      </div>

      <div className="absolute top-[1105px] left-[1042px] w-[282px] h-[70px]">
        <Button className="absolute top-0 left-0 w-[280px] h-[70px] bg-white rounded-[45px] shadow-[0px_4px_4px_#81818140,inset_0px_4px_4px_#c3c3c340] h-auto">
          <span className="bg-[linear-gradient(136deg,rgba(29,169,223,1)_0%,rgba(85,114,196,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-transparent text-lg tracking-[0] leading-[30px]">
            Key Benefits
          </span>
          <img
            className="w-[25px] h-[25px] ml-2 object-cover"
            alt="Download"
            src="/download--1--3.png"
          />
        </Button>
      </div>

      <nav className="absolute top-[77px] left-[289px] w-[1084px] h-[53px] flex">
        <div className="mt-4 w-[361px] flex gap-[70px]">
          <a
            href="#"
            className="w-[51px] h-[22px] [font-family:'Museo_Sans_Rounded-700',Helvetica] text-[#3e89dd] text-lg leading-[normal] underline font-normal tracking-[0]"
          >
            Home
          </a>

          <a
            href="#"
            className="w-[73px] h-[22px] [font-family:'Museo_Sans
_Rounded-500',Helvetica] font-normal text-[#191819] text-lg tracking-[0] leading-[normal]"
          >
            About us
          </a>

          <a
            href="#"
            className="w-[91px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#191819] text-lg tracking-[0] leading-[normal]"
          >
            Contact Us
          </a>
        </div>

        <Button className="ml-[267px] gap-[25px] bg-[linear-gradient(90deg,rgba(215,65,165,1)_0%,rgba(236,84,134,1)_100%)] w-[149px] rounded-[30px] overflow-hidden h-auto">
          <img
            className="w-[60px] h-[53px] ml-[-55px]"
            alt="Rectangle"
            src="/rectangle-365.svg"
          />

          <span className="w-[90px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal]">
            Apply Now
          </span>
        </Button>

        <Button className="ml-[5px] gap-2.5 bg-[linear-gradient(92deg,rgba(52,148,224,1)_0%,rgba(14,180,232,1)_100%)] w-[149px] rounded-[30px] overflow-hidden h-auto">
          <img
            className="w-[60px] h-[53px] ml-[-54px]"
            alt="Rectangle"
            src="/rectangle-366.svg"
          />

          <span className="w-[117px] h-[22px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal]">
            Student Portal
          </span>
        </Button>

        <Button className="h-[53px] relative ml-1 border-[none] w-[149px] rounded-[30px] overflow-hidden before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[30px] before:[background:linear-gradient(92deg,rgba(52,147,224,1)_0%,rgba(13,180,232,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none h-auto">
          <span className="w-[99px] h-[22px] bg-[linear-gradient(90deg,rgba(58,140,222,1)_0%,rgba(11,182,231,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-transparent text-lg tracking-[0] leading-[normal]">
            for Colleges
          </span>
        </Button>
      </nav>

      <div className="absolute top-[707px] left-[81px] w-[97px] [font-family:'Museo_Sans_Rounded-700',Helvetica] font-normal text-[#4a484a] text-[32px] tracking-[0] leading-[30px]">
        4.8/5
      </div>

      <div className="absolute top-[758px] left-[81px] w-[119px] h-6 flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <img
            key={`star-${star}`}
            className={`${star === 1 ? "w-[23px] h-[23px]" : star === 5 ? "mt-px w-[23px] h-[23px] ml-px" : "mt-px w-[22px] h-[22px] ml-px"} object-cover`}
            alt="Image"
            src="/image-10.png"
          />
        ))}
      </div>

      <p className="absolute top-[798px] left-[81px] w-[177px] [font-family:'Museo_Sans_Rounded-500',Helvetica] font-normal text-[#4a484a] text-base tracking-[0] leading-[30px]">
        Trusted for quality
        <br />
        learning &amp; support
      </p>

      <img
        className="absolute top-20 left-[71px] w-[161px] h-14 object-cover"
        alt="Frame"
        src="/frame-76--1--1.png"
      />

      <a
        href="#"
        className="absolute top-[9553px] left-[642px] [font-family:'Museo_Sans_Rounded-500',Helvetica] text-[#3a3740] text-xl leading-[25px] underline whitespace-nowrap font-normal tracking-[0]"
      >
        more
      </a>

      <div className="absolute top-[9724px] left-[63px] w-[355px] h-[138px]">
        <img
          className="absolute top-0 left-12 w-[30px] h-[30px] object-cover"
          alt="Aim"
          src="/aim-2.png"
        />

        <img
          className="absolute top-[90px] left-[109px] w-[173px] h-[11px]"
          alt="Group"
          src="/group-485.png"
        />

        <img
          className="absolute top-32 left-[58px] h-2.5 w-2.5 object-cover"
          alt="Down arrow"
          src="/down-arrow-8.png"
        />

        <div className="absolute top-[31px] left-[21px] w-[84px] h-[83px] rounded-[42px/41.5px] border-2 border-dashed border-[#3478bd]" />

        <img
          className="absolute top-7 left-[62px] w-px h-[103px] object-cover"
          alt="Arrow"
          src="/arrow-1.svg"
        />

        <img
          className="absolute top-[72px] left-1.5 w-[99px] h-px object-cover"
          alt="Arrow"
          src="/arrow-2.svg"
        />

        <div className="absolute top-24 left-[121px] w-[92px] [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#3478bd] text-[10px] tracking-[0] leading-5 whitespace-nowrap">
          Building the future
        </div>

        <div className="absolute top-9 left-[206px] w-[61px] [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#3478bd] text-[10px] tracking-[0] leading-5 whitespace-nowrap">
          Future tech
        </div>

        <img
          className="absolute top-[68px] left-0 h-2.5 w-2.5 object-cover"
          alt="Down arrow"
          src="/down-arrow-8.png"
        />

        <img
          className="absolute top-[90px] left-[279px] h-[11px] w-2.5 object-cover"
          alt="Down arrow"
          src="/down-arrow-8.png"
        />

        <img
          className="absolute top-[3px] left-[236px] w-[115px] h-[115px] object-cover"
          alt="Arrow left"
          src="/arrow-left-2.png"
        />

        <img
          className="absolute top-9 left-7 w-[258px] h-[89px] object-cover"
          alt="Frame"
          src="/frame-76--1--1.png"
        />
      </div>
    </div>
  );
};
