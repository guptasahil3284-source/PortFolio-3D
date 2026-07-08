// Tech icon map — react-icons v5
// All icons from react-icons/si (Simple Icons) or react-icons/bi

export {
  SiReact as ReactIcon,
  SiNextdotjs as NextjsIcon,
  SiJavascript as JavascriptIcon,
  SiHtml5 as HtmlIcon,
  SiTailwindcss as TailwindIcon,
  SiNodedotjs as NodejsIcon,
  SiMongodb as MongodbIcon,
  SiMysql as MysqlIcon,
  SiExpress as ExpressIcon,
  SiGit as GitIcon,
  SiGithub as GithubIcon,
  SiCplusplus as CppIcon,
  SiPython as PythonIcon,
  SiSocketdotio as SocketioIcon,
  SiRazorpay as RazorpayIcon,
  SiVercel as VercelIcon,
  SiPostman as PostmanIcon,
} from "react-icons/si";

export { TbApi as ApiIcon } from "react-icons/tb";
export { BsCloudFill as SalesforceIcon } from "react-icons/bs";
export { SiGooglegemini as GeminiIcon } from "react-icons/si";

// Map iconKey → component + color
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiGit,
  SiGithub,
  SiCplusplus,
  SiPython,
  SiSocketdotio,
  SiRazorpay,
  SiGooglegemini,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { BsCloudFill } from "react-icons/bs";

export const TECH_ICONS = {
  react:      { Icon: SiReact,         color: "#61DAFB", label: "React" },
  nextjs:     { Icon: SiNextdotjs,     color: "#FFFFFF", label: "Next.js" },
  javascript: { Icon: SiJavascript,    color: "#F7DF1E", label: "JavaScript" },
  html:       { Icon: SiHtml5,         color: "#E34F26", label: "HTML / CSS" },
  tailwind:   { Icon: SiTailwindcss,   color: "#06B6D4", label: "Tailwind CSS" },
  nodejs:     { Icon: SiNodedotjs,     color: "#339933", label: "Node.js" },
  mongodb:    { Icon: SiMongodb,       color: "#47A248", label: "MongoDB" },
  mysql:      { Icon: SiMysql,         color: "#4479A1", label: "MySQL" },
  express:    { Icon: SiExpress,       color: "#AAAAAA", label: "Express" },
  git:        { Icon: SiGit,           color: "#F05032", label: "Git" },
  github:     { Icon: SiGithub,        color: "#FFFFFF", label: "GitHub" },
  cpp:        { Icon: SiCplusplus,     color: "#00599C", label: "C++" },
  python:     { Icon: SiPython,        color: "#3776AB", label: "Python" },
  socketio:   { Icon: SiSocketdotio,   color: "#010101", label: "Socket.io" },
  razorpay:   { Icon: SiRazorpay,      color: "#02042B", label: "Razorpay" },
  gemini:     { Icon: SiGooglegemini,  color: "#8E75B2", label: "Gemini AI" },
  nextauth:   { Icon: SiNextdotjs,     color: "#FFFFFF", label: "NextAuth" },
  api:        { Icon: TbApi,           color: "#00E5FF", label: "REST APIs" },
  salesforce: { Icon: BsCloudFill,     color: "#00A1E0", label: "Salesforce" },
};
