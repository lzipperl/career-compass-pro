/**
 * Edgar Schein's Career Orientations Inventory (COI)
 * 40 items mapped to 8 career anchors
 * Each anchor has 5 items (items are numbered 1-40)
 * 
 * Anchor Mapping:
 * TF (Technical/Functional):   1, 9, 17, 25, 33
 * GM (General Managerial):     2, 10, 18, 26, 34
 * AU (Autonomy/Independence):  3, 11, 19, 27, 35
 * SE (Security/Stability):     4, 12, 20, 28, 36
 * EC (Entrepreneurial):        5, 13, 21, 29, 37
 * SV (Service/Dedication):     6, 14, 22, 30, 38
 * CH (Pure Challenge):         7, 15, 23, 31, 39
 * LS (Lifestyle):              8, 16, 24, 32, 40
 * 
 * Rating Scale: 1 (Never true) to 6 (Always true)
 */

export const questions = [
  // --- Items 1-8 (one per anchor) ---
  { id: 1, anchor: "TF", text: "I dream of being so good at what I do that my expert advice will be sought continually." },
  { id: 2, anchor: "GM", text: "I am most fulfilled in my work when I have been able to integrate and manage the efforts of others." },
  { id: 3, anchor: "AU", text: "I dream of having a career that will allow me the freedom to do a job my own way and on my own schedule." },
  { id: 4, anchor: "SE", text: "Security and stability are more important to me than freedom and autonomy." },
  { id: 5, anchor: "EC", text: "I am always on the lookout for ideas that would permit me to start my own enterprise." },
  { id: 6, anchor: "SV", text: "I will feel successful in my career only if I have a feeling of having made a real contribution to the welfare of society." },
  { id: 7, anchor: "CH", text: "I dream of a career in which I can solve problems or win out in situations that are extremely challenging." },
  { id: 8, anchor: "LS", text: "I would rather leave my organization than to be put into a job that would compromise my ability to pursue personal and family concerns." },

  // --- Items 9-16 ---
  { id: 9, anchor: "TF", text: "I will feel successful in my career only if I can develop my technical or functional skills to a very high level of competence." },
  { id: 10, anchor: "GM", text: "I dream of being in charge of a complex organization and making decisions that affect many people." },
  { id: 11, anchor: "AU", text: "I am most fulfilled in my work when I am completely free to define my own tasks, schedules, and procedures." },
  { id: 12, anchor: "SE", text: "I would rather leave my organization altogether than accept an assignment that would jeopardize my security in that organization." },
  { id: 13, anchor: "EC", text: "Building my own business is more important to me than achieving a high-level managerial position in someone else's organization." },
  { id: 14, anchor: "SV", text: "I am most fulfilled in my career when I have been able to use my talents in the service of others." },
  { id: 15, anchor: "CH", text: "I will feel successful in my career only if I face and overcome very difficult challenges." },
  { id: 16, anchor: "LS", text: "I dream of a career that will permit me to integrate my personal, family, and work needs." },

  // --- Items 17-24 ---
  { id: 17, anchor: "TF", text: "Becoming a senior functional manager in my area of expertise is more attractive to me than becoming a general manager." },
  { id: 18, anchor: "GM", text: "I will feel successful in my career only if I become a general manager in some organization." },
  { id: 19, anchor: "AU", text: "I dream of having a career that will give me a sense of freedom and autonomy." },
  { id: 20, anchor: "SE", text: "I seek jobs in organizations that will give me a sense of security and stability." },
  { id: 21, anchor: "EC", text: "I feel successful in my career only if I have created something that is entirely the result of my own ideas and efforts." },
  { id: 22, anchor: "SV", text: "Using my skills to make the world a better place to live and work is more important to me than achieving a high-level managerial position." },
  { id: 23, anchor: "CH", text: "I have been most fulfilled in my career when I have solved seemingly unsolvable problems or won out over seemingly impossible odds." },
  { id: 24, anchor: "LS", text: "I feel successful in life only if I have been able to balance my personal, family, and career requirements." },

  // --- Items 25-32 ---
  { id: 25, anchor: "TF", text: "I would rather leave my organization than accept a rotational assignment that would take me out of my area of expertise." },
  { id: 26, anchor: "GM", text: "I am most fulfilled in my work when I have been able to take on projects requiring me to lead and coordinate diverse functions." },
  { id: 27, anchor: "AU", text: "I would rather leave my organization than accept a job that would reduce my autonomy and freedom." },
  { id: 28, anchor: "SE", text: "I dream of having a career that will allow me to feel a sense of stability and security." },
  { id: 29, anchor: "EC", text: "I dream of starting up and building my own business." },
  { id: 30, anchor: "SV", text: "I would rather leave my organization than accept an assignment that would undermine my ability to be of service to others." },
  { id: 31, anchor: "CH", text: "Working on problems that are almost insoluble is more important to me than achieving a high-level managerial position." },
  { id: 32, anchor: "LS", text: "I would rather leave my organization than accept a job that would interfere with my personal and family life." },

  // --- Items 33-40 ---
  { id: 33, anchor: "TF", text: "I am most fulfilled in my work when I have been able to use my special skills and talents." },
  { id: 34, anchor: "GM", text: "I would rather leave my organization than accept a job that would take me away from the general managerial track." },
  { id: 35, anchor: "AU", text: "I am most fulfilled in my work when I feel I have complete financial and professional independence." },
  { id: 36, anchor: "SE", text: "I do not want to be constrained by either an organization or the business world; what I want is to be sure of continuing employment and adequate income." },
  { id: 37, anchor: "EC", text: "I am most fulfilled in my career when I have been able to build something that is primarily the result of my own effort." },
  { id: 38, anchor: "SV", text: "I dream of having a career that makes a real contribution to humanity and society." },
  { id: 39, anchor: "CH", text: "I seek out work opportunities that strongly challenge my problem-solving and/or competitive skills." },
  { id: 40, anchor: "LS", text: "Balancing the demands of personal and professional life is more important to me than achieving a high-level managerial position." },
];

export const ratingLabels = {
  1: "Never true for me",
  2: "Rarely true",
  3: "Sometimes true",
  4: "Often true",
  5: "Usually true",
  6: "Always true for me",
};

export const QUESTIONS_PER_PAGE = 5;
