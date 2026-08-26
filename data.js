var supportScenarios = [
  {prompt: "A customer emails asking where their order is. Their tracking shows the package is still in transit. Write your reply.",
    checklist: [
      { label: "Acknowledges the customer's concern", keywords: ["understand", "sorry", "thanks", "concern"] },
      { label: "Provides the current order or tracking status", keywords: ["tracking", "in transit", "shipped", "order"] },
      { label: "Sets an appropriate expectation for delivery or the next update", keywords: ["delivery", "arrive", "update", "expected", "check"] }
    ],
    sample: "Hi [Name],\n\nThanks for reaching out. I checked your order and it is currently in transit. You can follow the latest updates here: [tracking link].\n\nIt is currently expected to arrive by [date]. If there are no updates by then, please let us know and we'll be happy to look into it further.\n\nBest,\n[Your name]"
  },
  {prompt: "A customer says they received the wrong item and wants to know what to do next. Write your reply.",
    checklist: [
      { label: "Apologizes for the incorrect item", keywords: ["sorry", "apolog", "apologies", "mistake"] },
      { label: "Explains the next step for resolving the issue", keywords: ["return", "replacement", "send", "exchange", "next step"] },
      { label: "Asks for any information needed to process the request", keywords: ["order", "photo", "picture", "number", "details"] }
    ],
    sample: "Hi [Name],\n\nI'm sorry you received the wrong item. We'd be happy to help get this sorted out.\n\nCould you please send us a photo of the item you received along with your order number? Once we have those details, we'll check the order and let you know the next steps for a replacement or exchange.\n\nThanks for your patience.\n\nBest,\n[Your name]"
  },
  {prompt: "A customer wants to cancel their order, but the order has already been shipped. Write your reply.",
    checklist: [
      { label: "Clearly explains that the order has already shipped", keywords: ["shipped", "already shipped", "dispatched", "in transit"] },
      { label: "Explains the available option", keywords: ["return", "refuse", "delivery", "return policy", "refund"] },
      { label: "Keeps the response helpful and professional", keywords: ["happy to help", "understand", "sorry", "please"] }
    ],
    sample: "Hi [Name],\n\nThanks for reaching out. I understand you'd like to cancel your order. Unfortunately, the order has already been shipped and can no longer be canceled at this stage.\n\nOnce the package arrives, you can request a return according to our return policy. You can also review the shipment status here: [tracking link].\n\nPlease let us know if you'd like help with the return process.\n\nBest,\n[Your name]"
  },
  {prompt: "A customer says they were charged twice for the same order. Write your reply.",
    checklist: [
      { label: "Acknowledges the billing concern", keywords: ["understand", "sorry", "concern", "charge"] },
      { label: "Checks or references the order and charges", keywords: ["order", "charge", "payment", "transaction", "account"] },
      { label: "Explains what will happen next", keywords: ["refund", "reverse", "check", "investigate", "update"] }
    ],
    sample: "Hi [Name],\n\nI'm sorry for the concern. I'll be happy to look into the duplicate charge for you.\n\nI've checked your order and can see that [brief explanation]. If the second charge was processed incorrectly, we'll arrange for it to be reversed/refunded. I'll keep you updated once we've confirmed the payment details.\n\nThanks for bringing this to our attention.\n\nBest,\n[Your name]"
  },
  {prompt: "A customer has been helped with their issue and confirms that everything is now working. Write a short closing message.",
    checklist: [
      { label: "Confirms or acknowledges that the issue is resolved", keywords: ["glad", "resolved", "fixed", "working", "sorted"] },
      { label: "Offers further help if needed", keywords: ["reach out", "let us know", "help", "anything else"] },
      { label: "Ends with a friendly and professional tone", keywords: ["thank you", "thanks", "glad", "happy"] }
    ],
    sample: "You're very welcome, [Name]! I'm glad we were able to get this sorted out.\n\nIf you need anything else, please don't hesitate to reach out. We're happy to help.\n\nHave a great day!\n\nBest,\n[Your name]"
  }
];

var inboxQuestions = [
  {q:"From: Client — Subject: \"Can you send me the updated product list before our meeting at 2 PM?\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:0,
    explain:"The client has requested a specific task with a same-day deadline. It should be prioritized ahead of routine work."
  },
  {q:"From: Weekly Newsletter — Subject: \"5 productivity tips for remote teams\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:2,
    explain:"This is informational content with no action required. Read it only if useful, then archive it."
  },
  {q:"From: Client — Subject: \"Whenever you have time, could you organize these files into the new folders?\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:1,
    explain:"The task needs action, but there is no urgent deadline. Add it to the regular task queue and complete it based on priority."
  },
  {q:"From: Unknown Sender — Subject: \"You've WON a free cruise! Claim your prize now!\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:3,
    explain:"An unexpected prize combined with urgency and a suspicious link is a common spam or phishing pattern. Don't click the link."
  },
  {q:"From: Client — Subject: \"Quick favor — can you update the presentation before my 3 PM call?\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:0,
    explain:"There is a clear deadline only a few hours away and the task is directly requested by the client. It should be handled immediately."
  },
  {q:"From: Coworker — Subject: \"Project update — Week 3\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:2,
    explain:"If you're only copied for visibility and no action is requested, there's no need to interrupt your current work."
  },
  {q:"From: Vendor — Subject: \"Invoice overdue — please review\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:1,
    explain:"An overdue invoice can have financial consequences, so it should be reviewed and flagged to the appropriate person promptly."
  },
  {q:"From: Google Drive — Subject: \"John shared a file with you\"",
    options:["Urgent — handle now", "Today — handle before end of day", "FYI — no action needed", "Delete / archive"],
    correct:2,
    explain:"A shared file notification doesn't necessarily require immediate action. Check it when relevant to your current tasks."
  }
];

var calendarQuestions = [
  {q:"A client asks you to schedule a 30-minute call with them and another person. The client is available 9:00 AM–12:00 PM, while the other person is available 10:30 AM–2:00 PM. Which time would work for both?",
   options:["9:30 AM","10:30 AM","12:30 PM","2:00 PM"],
   correct:1,
   explain:"Both people are available from 10:30 AM to 12:00 PM, so 10:30 AM is a valid option."
  },
  {q:"Your client is in New York (EDT, UTC-4) and asks for a call at 10:00 AM their time. You're in Manila (UTC+8). What time should you put on your own calendar?",
   options:["10:00 PM","8:00 PM","6:00 PM","12:00 AM"],
   correct:0,
   explain:"Manila is 12 hours ahead of New York during EDT. A 10:00 AM meeting in New York is 10:00 PM in Manila."
  },
  {q:"A client asks you to schedule a meeting immediately after another meeting that ends at 2:00 PM. What should you consider before booking the next meeting at 2:00 PM?",
    options:["Nothing — back-to-back meetings are always fine", "Whether the client needs a buffer between meetings", "Whether the meeting title is short enough", "Whether the calendar has more than 10 events"],
    correct:1,
    explain:"A short buffer can give the client time to finish the previous meeting, take a break, or prepare for the next one. Check their preferences before booking."
  },
  {q:"You notice your client already has a meeting scheduled at 3:00 PM. A new client asks for the same time. What's the best response?",
    options:["Book both meetings anyway", "Delete the existing meeting", "Check the calendar and offer the new client an available alternative", "Ignore the new client's request"],
    correct:2,
    explain:"Avoid double-booking. Check the calendar and offer another available time instead of changing an existing commitment without permission."
  },
  {q:"A client asks you to schedule a recurring meeting every Friday at 9:00 AM. Before sending the recurring invite, what should you check?",
    options:["Only whether this Friday is available", "Whether future Fridays have conflicts and whether the time works for everyone", "Whether the meeting title uses capital letters", "Nothing — recurring meetings don't need to be checked"],
    correct:1,
    explain:"Recurring meetings can create conflicts later. Check future dates and confirm that the recurring time works for everyone involved."
  },
  {q:"A client says, \"I'm free anytime Tuesday afternoon.\" What should you do?",
    options:["Choose any time without checking their calendar", "Book the latest possible time", "Check the calendar and choose a reasonable available slot", "Ask them to give you an exact minute"],
    correct:2,
    explain:"You have enough information to look for a suitable opening. Check the calendar and choose a reasonable time within the stated availability."
  },
  {q:"A client asks you to schedule a 1-hour meeting, but the only available slot is 30 minutes long. What's the best move?",
    options:["Book the 30-minute slot anyway", "Double-book another meeting to create an hour", "Look for another suitable time or ask the client whether 30 minutes is acceptable", "Cancel the client's other meetings"],
    correct:2,
    explain:"Don't create a conflict or shorten the meeting without approval. Find another suitable slot or confirm whether the client is willing to shorten the meeting."
  },
  {q:"You're scheduling a meeting with people in Manila, London, and New York. What's the safest approach?",
    options:["Use your own timezone without mentioning it", "Pick a time and assume everyone will understand", "Confirm the timezone shown on the invite and make it clear which timezone the meeting time refers to", "Ask everyone to convert the time themselves"],
    correct:2,
    explain:"When multiple time zones are involved, make the timezone clear and verify the calendar invite so everyone receives the correct local time."
  }
];

var researchQuestions = [
  {q:"Your client asks you to find the official customer service number for a company. Where should you look first?",
    options:["A random forum post", "The company's official website", "A third-party listing with no source", "A social media comment"],
    correct:1,
    explain:"Start with the company's official website because it is the most reliable source for its own contact information."
  },
  {q:"Your client asks you to verify a statistic before including it in a report. What's the best approach?",
    options:["Use the first result on Google", "Find and verify the original or most authoritative source", "Copy the statistic from another blog", "Use the number without checking the source"],
    correct:1,
    explain:"Important statistics should be traced back to the original or most authoritative source to make sure the number is accurate and has the right context."
  },
  {q:"You need to find a PDF report about a company's 2025 sales performance. Which Google search operator can help narrow your results?",
    options:["filetype:pdf", "pdfonly:", "document:", "type:report"],
    correct:0,
    explain:"Using filetype:pdf limits Google results to PDF files, making it easier to find reports and other documents."
  },
  {q:"A client asks you to compare the prices of five competitors. What's the best way to organize your findings?",
    options:["Keep the information in your memory", "Record the company, product, price, URL, and date checked in a spreadsheet", "Take screenshots without labeling them", "Send the information as separate messages"],
    correct:1,
    explain:"A structured spreadsheet makes it easy for the client to compare results and allows the research to be checked or updated later."
  },
  {q:"You find two websites giving different information about when a company was founded. What should you do?",
    options:["Use whichever result appeared first", "Check another reliable source and compare the information", "Choose the date that sounds more likely", "Pick one without mentioning the difference"],
    correct:1,
    explain:"When sources conflict, check another reliable source and compare the information before deciding which answer is most credible."
  },
  {q:"You're researching a company's current services for a client. You find a useful article published three years ago. What should you do?",
    options:["Use it because it appears on Google", "Check the company's current website or another recent source", "Assume the information hasn't changed", "Use the article without mentioning its date"],
    correct:1,
    explain:"Older information may no longer be accurate. Verify important details using a current source, preferably the company's official website."
  },
  {q:"Your client asks you to research a product and provide the current price. You find three different prices on different websites. What should you do?",
    options:["Choose the cheapest price", "Choose the first price you found", "Check the official seller or product page and note when the price was checked", "Average the three prices"],
    correct:2,
    explain:"Prices can change frequently. Use the most authoritative source available and record the date you checked the price."
  },
  {q:"You are asked to research a company and send the client a summary. Which information is most useful to include with each important claim?",
    options:["Your personal opinion", "The source URL", "Only a screenshot", "The Google search query"],
    correct:1,
    explain:"Including the source URL allows the client to verify the information and makes your research easier to review."
  }
];

var filesQuestions = [
  {q:"Your client asks you to save a quarterly report. Which file name would be easiest to find later?",
    options:["Final_Final_v2_USE_THIS_ONE.docx", "2026-08-07_ClientReport_Q2.docx", "doc1.docx", "report.docx"],
    correct:1,
    explain:"A consistent file name with the date, client/project, and document type makes files easier to search, sort, and identify."
  },
  {q:"You manage files for three clients. Which folder structure would make their files easiest to manage as your workload grows?",
    options:["One large folder containing all client files", "Clients > Client Name > Project Name", "Separate random folders on the desktop", "One folder for documents, mixing files from all clients"],
    correct:1,
    explain:"Organizing files by client and then project keeps information separated and easy to find as you take on more clients."
  },
  {q:"You're updating a client's presentation and want to keep the previous version available. What's the best approach?",
    options:["Rename every copy 'final', 'final2', and 'final3'", "Use clear version numbers or dates, or use the platform's version history", "Overwrite the original without keeping a previous version", "Save copies with random file names"],
    correct:1,
    explain:"Clear version numbers, dates, or built-in version history make it easy to identify the latest version and restore an earlier one if needed."
  },
  {q:"A client asks you to find a contract from three months ago. Which habit would make this easiest?",
    options:["Use a consistent folder structure and descriptive file names", "Try to remember where you saved it", "Search through your entire email inbox first", "Ask the client to send the contract again"],
    correct:0,
    explain:"Consistent folders and descriptive file names make older documents much faster to locate."
  },
  {q:"You're organizing a shared Google Drive for a client and their team. What should you do before everyone starts adding files?",
    options:["Let everyone organize files however they prefer", "Agree on a shared folder structure and file-naming convention", "Keep important files in individual My Drive folders", "Allow everyone to create their own duplicate folders"],
    correct:1,
    explain:"A shared structure and naming convention keeps the drive organized and makes it easier for everyone to find and manage files."
  },
  {q:"A project has been completed and the client no longer needs the files in the active project folder. What should you do?",
    options:["Delete everything immediately", "Move the files to a clearly labeled Archive or Completed folder", "Leave everything in the active folder", "Download everything to your personal computer"],
    correct:1,
    explain:"Archiving completed work keeps active folders organized while preserving files that may be needed later."
  },
  {q:"You notice that a shared folder contains three copies of the same document. What should you do first?",
    options:["Delete all three copies", "Identify which version is current before removing or archiving duplicates", "Rename all three files 'Final'", "Move all three to your desktop"],
    correct:1,
    explain:"Before deleting duplicates, confirm which file is the current version and whether any of the others are still needed."
  },
  {q:"A client gives you a folder containing invoices, contracts, images, and reports. What's the best first step when organizing it?",
    options:["Rename every file immediately", "Understand the client's preferred structure and group files into logical categories", "Delete files you don't recognize", "Move everything into one new folder"],
    correct:1,
    explain:"Understand the client's needs first, then create a logical structure that makes the files easy to find and maintain."
  }
];

var toolsQuestions = [
  {q:"A client wants customers to book meetings with them without sending multiple emails back and forth. Which tool would be most suitable?",
    options:["Canva", "Calendly", "Trello", "Loom"],
    correct:1,
    explain:"Calendly lets people view available time slots and book meetings automatically, reducing scheduling back-and-forth."
  },
  {q:"Your client wants a visual board where you can move tasks between To Do, In Progress, and Done. Which tool would be a good choice?",
    options:["Trello", "DocuSign", "Zoom", "QuickBooks"],
    correct:0,
    explain:"Trello uses boards, lists, and cards to visually organize tasks and workflows."
  },
  {q:"A client sends you a contract and asks you to prepare it for electronic signing. Which tool would you most likely use?",
    options:["Slack","DocuSign","Canva","Trello"],
    correct:1,
    explain:"DocuSign is an electronic signature platform commonly used to send documents for signing and track their status."
  },
  {q:"You need to show a client how to perform a task on their computer. Instead of writing a long explanation, what tool could you use to record a quick walkthrough?",
    options:["Loom","QuickBooks","Calendly","Trello"],
    correct:0,
    explain:"Loom lets you record your screen, camera, and voice to create quick instructional walkthroughs."
  },
  {q:"A client asks you to create a simple Instagram post announcing a promotion. Which tool would be the most suitable?",
    options:["Canva","QuickBooks","DocuSign","Calendly"],
    correct:0,
    explain:"Canva provides templates and design tools that are useful for creating social media graphics without advanced design skills."
  },
  {q:"Your client wants repetitive information from one app to automatically trigger an action in another app. Which type of tool would be most useful?",
    options:["Video conferencing software","Graphic design software","Automation software such as Zapier","Electronic signature software"],
    correct:2,
    explain:"Automation platforms such as Zapier connect different apps so that an action in one can automatically trigger another."
  },
  {q:"Your client needs a secure way for several team members to access shared work passwords without sending passwords through chat. What would be most appropriate?",
    options:["Canva","A password manager such as 1Password","Google Calendar","Trello"],
    correct:1,
    explain:"Password managers can securely store credentials and provide controlled access to shared accounts."
  },
  {q:"A client asks you to create and send an invoice and keep track of business expenses. Which type of tool would be most appropriate?",
    options:["Project management software","Video editing software","Accounting software such as QuickBooks","Screen recording software"],
    correct:2,
    explain:"Accounting tools such as QuickBooks can be used for invoicing, expenses, and other basic bookkeeping tasks."
  },
  {q:"A client wants the team to communicate about projects without filling up their email inboxes. Which tool would be most suitable?",
    options:["Slack","Canva","QuickBooks","Calendly"],
    correct:0,
    explain:"Slack is a team communication platform commonly used for organized conversations, updates, and collaboration."
  },
  {q:"Your client wants you to manage tasks, deadlines, and projects in one place. Which type of tool would be most appropriate?",
    options:["Project management software such as Asana or ClickUp","Graphic design software","Video conferencing software","Password management software"
    ],
    correct:0,
    explain:"Project management tools such as Asana and ClickUp help teams organize tasks, deadlines, projects, and responsibilities."
  },
  {q:"A client asks you to create a spreadsheet containing customer information, expenses, and sales data. Which tool would be most suitable?",
    options:["Google Sheets or Microsoft Excel","Loom","DocuSign","Calendly"],
    correct:0,
    explain:"Google Sheets and Microsoft Excel are commonly used to organize, calculate, filter, and analyze structured data."
  },
  {q:"Your client wants you to store documents so both of you can access and edit them online. Which tool would be most appropriate?",
    options:["Google Drive","Zoom","Trello","Canva"],
    correct:0,
    explain:"Google Drive provides cloud storage and allows files to be shared and collaborated on online."
  },
  {q:"A client asks you to schedule a video meeting with a customer. Which tool could you use to host the meeting?",
    options:["Zoom","QuickBooks","Trello","DocuSign"],
    correct:0,
    explain:"Zoom is a video conferencing platform commonly used for online meetings, calls, and presentations."
  },
  {q:"A client wants you to create a document that several team members can edit at the same time. Which tool would be appropriate?",
    options:["Google Docs","Calendly","Loom","Zapier"],
    correct:0,
    explain:"Google Docs allows multiple people to collaborate on and edit documents in real time."
  },
  {q:"You are assisting an online store and need to add products, update prices, and manage inventory. Which platform might you work with?",
    options:["Shopify","Loom","Slack","Calendly"],
    correct:0,
    explain:"Shopify is an e-commerce platform where stores can manage products, orders, inventory, customers, and other store settings."
  },
  {q:"A customer contacts an online store and you need to manage their support conversation and ticket history. Which type of tool would be most useful?",
    options:["A customer support/helpdesk platform such as Gorgias","Canva","Calendly","Google Sheets"],
    correct:0,
    explain:"Helpdesk platforms such as Gorgias organize customer conversations, tickets, and support requests."
  },
  {q:"A client wants you to schedule and publish social media content from one place. Which type of tool would be useful?",
    options:["A social media management platform","An accounting platform","An e-signature platform","A password manager"],
    correct:0,
    explain:"Social media management platforms allow you to plan, schedule, publish, and sometimes monitor content across social networks."
  },
  {q:"You need to create a simple form to collect information from a client's customers. Which tool would be a good option?",
    options:["Google Forms","Trello","Loom","QuickBooks"],
    correct:0,
    explain:"Google Forms makes it easy to create forms, collect responses, and organize the results in Google Sheets."
  },
  {q:"A client wants you to keep track of important tasks and deadlines using a simple visual board. Which tool could you use?",
    options:["Trello","DocuSign","Zoom","Canva"],
    correct:0,
    explain:"Trello uses boards, lists, and cards to visually organize tasks and track their progress."
  },
  {q:"A client wants to automate a process where a new form submission automatically creates a task in their project management system. What could you use?",
    options:["Zapier","Canva","Zoom","Google Docs"],
    correct:0,
    explain:"Zapier can connect different applications and automate workflows, such as turning a form submission into a new task."
  }
];

var emailScenarios = [
  { prompt:"A client emailed asking why their monthly report is late. Write a reply that explains the delay (a server migration) and gives a new delivery date (two business days from now).",
    checklist:[
      { label:"Clear subject line that references the report", keywords:["subject:"] },
      { label:"Polite greeting", keywords:["hi ","hello","dear "] },
      { label:"Acknowledges the delay directly, no vague excuses", keywords:["delay","sorry","apolog","behind"] },
      { label:"Gives a concrete new delivery date", keywords:["monday","tuesday","wednesday","thursday","friday","business day","tomorrow","by end of day"] },
      { label:"Professional sign-off", keywords:["best,","regards","sincerely","thanks,"] }
    ],
    sample:"Subject: Re: March Report \u2014 Updated Delivery Date\n\nHi [Name],\n\nThank you for your patience \u2014 and I'm sorry for the delay. We had an unplanned server migration this week that pushed back report generation. I expect to have your completed report to you by end of day Thursday.\n\nI'll flag you the moment it's ready. Thanks again for understanding.\n\nBest,\n[Your name]" },
  { prompt:"You need to ask your manager for two days off next month for a family event. Write the request email.",
    checklist:[
      { label:"Subject line states the purpose (time-off request)", keywords:["subject:"] },
      { label:"States the specific dates clearly", keywords:["monday","tuesday","wednesday","thursday","friday","month"] },
      { label:"Offers a plan for coverage or handoff", keywords:["cover","handle","handoff","backup","coverage"] },
      { label:"Gives reasonable advance notice", keywords:["advance","notice","next month","ahead"] },
      { label:"Thanks them / professional sign-off", keywords:["thanks","thank you","regards","best,"] }
    ],
    sample:"Subject: Time Off Request \u2014 [Dates]\n\nHi [Manager],\n\nI'd like to request [Month Day\u2013Day] off for a family event. I'll make sure [tasks/coverage plan] are handled before I leave, and [colleague] can cover anything urgent while I'm out.\n\nLet me know if these dates work \u2014 happy to adjust if needed.\n\nThanks,\n[Your name]" },
  { prompt:"A vendor sent an invoice with the wrong amount charged. Write an email politely flagging the error and requesting a corrected invoice.",
    checklist:[
      { label:"References the specific invoice number/date", keywords:["invoice #","invoice#","invoice number"] },
      { label:"States exactly what's wrong (expected vs. charged amount)", keywords:["expected","charged","billed","instead of","should be"] },
      { label:"Stays polite and assumes it was a genuine mistake", keywords:["mistake","error","understand"] },
      { label:"Clearly requests a corrected invoice", keywords:["corrected invoice","resend","updated invoice","new invoice"] },
      { label:"Professional sign-off", keywords:["best,","regards","thanks,"] }
    ],
    sample:"Subject: Invoice #1042 \u2014 Amount Discrepancy\n\nHi [Vendor],\n\nI noticed Invoice #1042 was billed at $540, but our agreement lists $450 for this service. Could you confirm and send over a corrected invoice when you get a chance?\n\nThanks for looking into it!\n\nBest,\n[Your name]" }
];

var contactEntrySource = [
  { name:"Maria Santos", email:"msantos@brightpath.co", phone:"(555) 214-7788", company:"BrightPath Co." },
  { name:"James Cole", email:"jcole@harboranalytics.com", phone:"(555) 903-2214", company:"Harbor Analytics" },
  { name:"Aiko Tanaka", email:"atanaka@lumenstudio.jp", phone:"(555) 447-1190", company:"Lumen Studio" },
  { name:"David Reyes", email:"dreyes@northgate.io", phone:"(555) 622-8850", company:"Northgate" },
  { name:"Sophie Laurent", email:"slaurent@bellemaison.fr", phone:"(555) 311-0092", company:"Belle Maison" },
  { name:"Tunde Okafor", email:"tokafor@vertexgroup.ng", phone:"(555) 785-4423", company:"Vertex Group" }
];

var orderEntrySource = [
  { item:"Wireless Mouse", sku:"WM-1042", qty:"3", price:"$14.99" },
  { item:"USB-C Cable 2m", sku:"UC-2201", qty:"5", price:"$8.50" },
  { item:"Desk Lamp", sku:"DL-3390", qty:"1", price:"$22.00" },
  { item:"Notebook Set", sku:"NB-0087", qty:"10", price:"$6.25" },
  { item:"Bluetooth Speaker", sku:"BS-5567", qty:"2", price:"$34.99" }
];

var interviewQuestions = [
  { q:"Tell me about yourself and your experience as a VA.", tip:"Keep it to 60\u201390 seconds: your current focus, 2\u20133 relevant skills or experiences, and why you're excited about this kind of work." },
  { q:"Why do you want to work as a virtual assistant?", tip:"Connect genuine strengths (organization, communication, adaptability) to the variety and flexibility of VA work \u2014 avoid generic answers." },
  { q:"How do you handle multiple deadlines from different clients?", tip:"Mention a concrete system \u2014 a prioritized task list, calendar blocking, or a tool \u2014 and how you communicate about capacity." },
  { q:"Tell me about a time you made a mistake with a client. How did you handle it?", tip:"Use a brief STAR structure: situation, what you did, and what changed afterward. Own it \u2014 don't deflect." },
  { q:"How do you handle a client who is unclear about what they want?", tip:"Show that you ask clarifying questions and confirm scope in writing before starting work." },
  { q:"What tools are you comfortable using?", tip:"Group them by category: communication (Slack), scheduling (Calendly), project management (Trello/Asana), files (Google Workspace)." },
  { q:"How do you protect client confidentiality?", tip:"Mention things like NDAs, secure password storage, and not discussing client details outside agreed channels." },
  { q:"Describe your ideal working hours and communication style.", tip:"Be honest and specific \u2014 clients value predictability far more than vague \"anytime\" availability." },
  { q:"How would you handle receiving negative feedback from a client?", tip:"Show you'd listen without getting defensive, ask for specifics, and describe how you'd adjust." },
  { q:"What's your hourly rate, and how did you decide on it?", tip:"Have an actual number ready, with a brief rationale \u2014 experience level, market rate, or task complexity." }
];

var ecommerceQuizQuestions = [
  { q:"A customer disputes a charge with their bank (a chargeback) even though the order was delivered and tracking confirms delivery. What should you do first?",
    options:["Immediately refund to avoid conflict","Gather delivery proof and respond to the dispute through the payment processor","Ignore it since it's out of your hands","Block the customer"],
    correct:1,
    explain:"Most payment processors let merchants submit evidence disputing a chargeback. Delivery confirmation is strong evidence to include." },
  { q:"A supplier tells you an item is now out of stock, but it's still listed as available on the store. What should you do?",
    options:["Wait for a customer to complain first","Update the listing right away to prevent overselling","Raise the price to slow down sales","Delete the entire product page"],
    correct:1,
    explain:"Updating the listing immediately prevents overselling an item you can no longer fulfill, which avoids cancellations and disappointed customers." },
  { q:"A customer asks if two items can be bundled at a discount. This isn't an existing store policy. What should you do?",
    options:["Offer the discount yourself right away","Check with your client or manager before promising a custom discount","Tell the customer no without explanation","Ignore the question"],
    correct:1,
    explain:"Custom pricing decisions are usually outside a VA's authority. Check first so you don't promise something the store can't honor." },
  { q:"It's the first day of a major sale and order volume has spiked significantly. Support messages are piling up. What's the best approach?",
    options:["Answer messages in random order","Triage by urgency \u2014 like failed payments or shipping errors \u2014 before general questions","Stop responding until the sale ends","Only answer the most recent messages"],
    correct:1,
    explain:"During high volume, sorting by real urgency and impact ensures the most time-sensitive issues get handled first." },
  { q:"A customer wants to return an item 5 days past the store's 30-day return window. What should you do?",
    options:["Automatically deny the request","Check whether there's an approved exception policy, and escalate if you're unsure","Approve it automatically without checking","Ignore the request"],
    correct:1,
    explain:"Follow the client's established policy for exceptions, and escalate if the situation isn't clearly covered by it." },
  { q:"A product listing shows three different prices across sales channels (your site, Amazon, eBay) due to unsynced updates. What should you do?",
    options:["Ignore it \u2014 it's not your job","Flag the mismatch and update prices to be consistent across channels","Set all prices to the lowest one immediately","Delete the listings on two of the channels"],
    correct:1,
    explain:"Inconsistent pricing across channels can confuse customers and cause disputes. Flag and correct it so pricing matches everywhere." },
  { q:"A customer leaves a negative public review claiming their item never arrived, but tracking shows it was delivered. What's the best response?",
    options:["Argue with them publicly in the review reply","Respond politely and offer to look into it further privately","Ignore the review","Report the customer to the marketplace immediately"],
    correct:1,
    explain:"Public reviews are best handled with a calm, brief reply, then moving details to a private channel like email or DM." },
  { q:"A client asks you to prep the store for the holiday season. What's one thing you should double-check before the busy season begins?",
    options:["Inventory counts and shipping cutoff dates","The store's font colors","Discounting everything randomly","Whether competitors are open"],
    correct:0,
    explain:"Accurate inventory and clear shipping cutoff dates prevent overselling and missed-delivery complaints during peak season." }
];

var supportQuizQuestions = [
  { q:"Your team has a Service Level Agreement (SLA) of responding to tickets within 4 hours. A ticket has been open for 3.5 hours with no reply. What should you do?",
    options:["Wait until it breaches the SLA","Prioritize and respond to it before the SLA is breached","Close the ticket","Forward it to another agent without any context"],
    correct:1,
    explain:"SLAs exist to set response expectations. A ticket approaching its deadline should be prioritized before it breaches." },
  { q:"A customer's tone is angry and uses some harsh language, but their underlying issue is valid. How should you respond?",
    options:["Match their tone","Stay calm, acknowledge their frustration, and focus on solving the issue","Refuse to help until they're polite","Ignore the message"],
    correct:1,
    explain:"Staying calm and focused on the actual problem de-escalates the situation faster than reacting to tone." },
  { q:"You don't have authority to approve refunds over $100 without manager approval. A customer requests a $150 refund. What do you do?",
    options:["Approve it anyway to keep them happy","Let them know you're checking with your manager and give a timeframe to follow up","Deny it outright","Ignore the request"],
    correct:1,
    explain:"Staying within your approval limits while being transparent about next steps keeps the customer informed without overstepping." },
  { q:"A canned response template mostly fits a customer's issue, but a couple of details don't quite match their specific situation. What should you do?",
    options:["Send it exactly as-is","Edit it to fit their specific situation before sending","Don't respond at all","Ask the customer to figure it out themselves"],
    correct:1,
    explain:"Templates are a starting point, not a final answer \u2014 always adjust details so the reply actually matches the customer's situation." },
  { q:"A customer's issue is outside what you're able to resolve, such as needing a technical fix from engineering. What's the best move?",
    options:["Guess an answer to seem helpful","Escalate it clearly, explaining what's needed, and set expectations with the customer","Tell the customer nothing","Close the ticket unresolved without explanation"],
    correct:1,
    explain:"Clear escalation with a timeframe keeps the customer informed instead of leaving them guessing why nothing is happening." },
  { q:"A customer submits the same complaint over email, chat, and social media. How should you handle it?",
    options:["Respond separately with different answers on each channel","Recognize it's the same issue and keep your response consistent across channels","Only reply to the one you saw last","Tell them to pick one channel"],
    correct:1,
    explain:"Inconsistent answers across channels erode trust. Keep the resolution and messaging the same everywhere." },
  { q:"After resolving an issue, the system prompts the customer for a satisfaction survey. What's a good habit before closing the ticket?",
    options:["Rush to close the ticket immediately after any reply","Confirm the customer's issue is actually fully resolved before closing","Ignore whether it's resolved and close anyway","Ask the customer to rate you 5 stars directly"],
    correct:1,
    explain:"Confirming full resolution before closing avoids reopened tickets and leads to more accurate, honest satisfaction ratings." },
  { q:"A ticket comes in flagged \"urgent\" by the customer, but reading it, it's a general question with no real time pressure. What should you do?",
    options:["Treat it as low priority and ignore the flag entirely","Review the actual content and prioritize based on real urgency, not just the label","Always trust labels no matter what","Escalate every \"urgent\" ticket automatically"],
    correct:1,
    explain:"Labels aren't always accurate. Reading the actual content helps you prioritize based on genuine urgency." }
];

var adminQuizQuestions = [
  { q:"You're asked to book a flight for your manager, who has a strict preference for aisle seats and no red-eye flights. What should you check before booking?",
    options:["Only the price","Price, seat type, and flight timing together","Only the flight timing","Nothing \u2014 just book the cheapest option"],
    correct:1,
    explain:"Booking without checking stated preferences can create a frustrating trip even if the price was good." },
  { q:"You're compiling an expense report and one receipt is missing a date. What should you do?",
    options:["Guess the date and submit it","Ask the person who submitted it for the correct date before finalizing","Leave it blank","Reject the entire report"],
    correct:1,
    explain:"Guessing on financial records can cause bigger issues later. Confirm missing details before finalizing." },
  { q:"You're taking meeting minutes for a client call. What's most important to capture accurately?",
    options:["Every single word said","Key decisions, action items, and who owns them","Only the jokes people made","Nothing \u2014 minutes aren't important"],
    correct:1,
    explain:"Useful minutes focus on decisions and action items with clear ownership, not a word-for-word transcript." },
  { q:"Your manager asks you to draft a company-wide email announcing a policy change. What should you do before sending it?",
    options:["Send it immediately once drafted","Have your manager review and approve the final wording first","Send it only to yourself","Skip review since it's just an announcement"],
    correct:1,
    explain:"Company-wide announcements, especially about policy, should be approved before going out \u2014 wording matters." },
  { q:"You need to submit a purchase request for new office supplies. What information should you include so it's approved quickly?",
    options:["Just the item name","Item, quantity, estimated cost, and reason for the purchase","Nothing extra \u2014 they'll ask if needed","A rough guess at the price"],
    correct:1,
    explain:"Complete requests with cost and justification get approved faster than vague ones that require follow-up questions." },
  { q:"Your manager has back-to-back virtual meetings all day with no breaks. What could you flag when building their calendar?",
    options:["Nothing \u2014 it's not your place","That back-to-back meetings with no breaks could lead to burnout or lateness","Add even more meetings to fill any gaps","Cancel all of their meetings"],
    correct:1,
    explain:"A good admin VA proactively flags scheduling issues like missing breaks, rather than just filling the calendar as requested." },
  { q:"You're asked to organize a small team offsite. Which task should you handle first?",
    options:["Book flashy entertainment first","Confirm date, headcount, and budget before booking anything","Pick a venue randomly","Ask attendees to plan it themselves"],
    correct:1,
    explain:"Confirming the basics first \u2014 date, headcount, budget \u2014 avoids costly changes once bookings are already made." },
  { q:"A vendor contract is up for renewal in two weeks, and no one has flagged it yet. What should you do?",
    options:["Ignore it \u2014 it's not urgent","Bring it to your manager's attention now so there's time to review and decide","Wait until it expires","Renew it yourself without approval"],
    correct:1,
    explain:"Flagging upcoming renewals early gives decision-makers enough time to review terms instead of being rushed." }
];

var socialQuizQuestions = [
  { q:"A post you scheduled is about to go live during a major, unrelated global news event. What should you do?",
    options:["Let it publish as scheduled regardless","Consider delaying or adjusting it depending on the tone of the moment","Delete the entire account","Post twice as much instead"],
    correct:1,
    explain:"Brands often pause or adjust scheduled content around major news events to avoid appearing tone-deaf." },
  { q:"Engagement on a client's posts has been dropping steadily over the past month. What should you check first?",
    options:["Nothing \u2014 engagement naturally fluctuates randomly","Posting times, content type, and any recent platform/algorithm changes","Just post more often blindly","Delete all the old posts"],
    correct:1,
    explain:"A steady decline usually has a cause worth investigating \u2014 timing, content mix, or platform changes are common culprits." },
  { q:"A follower asks a detailed product question in the comments of a post. What's the best move?",
    options:["Ignore public comments entirely","Reply publicly with a helpful answer, or move to DMs for detailed or private info","Delete the comment","Reply with just an emoji"],
    correct:1,
    explain:"Responding shows engagement to everyone watching, while sensitive or lengthy details can move to a private channel." },
  { q:"You're planning content a month in advance. What should a content calendar typically track?",
    options:["Just the caption text","Platform, post date/time, content type, and status (draft/scheduled/posted)","Nothing \u2014 it's all improvised","Only hashtags"],
    correct:1,
    explain:"A useful content calendar tracks enough structured detail that anyone on the team can see what's planned and its status." },
  { q:"A hashtag you commonly use has suddenly become associated with a controversial topic. What should you do?",
    options:["Keep using it without checking","Research what it's now associated with before using it again","Use it more to try to counter the controversy","Stop using hashtags altogether from now on"],
    correct:1,
    explain:"Hashtag meanings can shift quickly. A quick check before reuse avoids accidentally attaching a client's post to something unrelated or negative." },
  { q:"You want to know if Tuesday or Thursday posts perform better for a client's audience. What's the best way to find out?",
    options:["Guess based on personal preference","Check the account's analytics or insights for past post performance","Ask a friend","Copy a competitor's schedule exactly"],
    correct:1,
    explain:"The account's own analytics reflect that specific audience's behavior, which is more reliable than guessing or copying others." },
  { q:"A client wants to run a giveaway to boost followers. What should you clarify before launching it?",
    options:["Nothing \u2014 just launch it","The rules, eligibility, prize, and how winners will be chosen and announced","Only the prize","Whether it will go viral"],
    correct:1,
    explain:"Clear rules and a defined winner-selection process avoid confusion, complaints, or platform policy issues later." },
  { q:"You notice a competitor's post format is getting a lot of engagement. What's an appropriate way to use that insight?",
    options:["Copy their post word-for-word","Adapt the format or idea in an original way that fits the client's brand","Report the competitor","Ignore it completely"],
    correct:1,
    explain:"Taking inspiration from a working format is normal \u2014 copying content directly isn't, and it doesn't reflect the client's own brand voice." }
];

var socialScenarios = [
  { prompt:"Write an Instagram caption announcing a 20%-off weekend sale for a client's skincare brand. Keep it on-brand: warm, simple, not overly salesy.",
    checklist:[
      { label:"States the offer clearly (20% off, weekend only)", keywords:["20%","20 percent","weekend","this weekend"] },
      { label:"Includes a clear call to action", keywords:["shop now","link in bio","grab yours","don't miss","tap the link"] },
      { label:"Matches a warm, non-pushy brand tone", keywords:["glow","self-care","treat","skin","gentle","love"] },
      { label:"Uses at least one relevant hashtag", keywords:["#"] }
    ],
    sample:"Your skin deserves a little extra love this weekend \u2728 Enjoy 20% off sitewide, Friday through Sunday only. Treat yourself (or someone you love) \u2014 shop now via the link in bio!\n\n#SkincareSale #GlowUp #WeekendTreat" },
  { prompt:"A follower comments on a product photo asking, \"Does this come in a smaller size?\" Write your reply.",
    checklist:[
      { label:"Directly answers or acknowledges the question", keywords:["yes","no","comes in","available in","size"] },
      { label:"Friendly, on-brand tone (not just a flat fact)", keywords:["thanks","great question","love","happy to help"] },
      { label:"Points them to where to get more info if needed", keywords:["dm","link in bio","website","message us","check out"] }
    ],
    sample:"Great question! Yes, this comes in a smaller size too \ud83d\udc9b Feel free to check the full size range via the link in bio, or DM us and we'll help you find the perfect fit!" },
  { prompt:"A customer leaves a comment saying the product they received doesn't match the photos and seems annoyed. Write your public reply.",
    checklist:[
      { label:"Acknowledges the concern without being defensive", keywords:["sorry","understand","hear you","apolog"] },
      { label:"Moves the detailed conversation to a private channel", keywords:["dm","message us","send us a message","private"] },
      { label:"Keeps the tone calm and brand-appropriate for a public reply", keywords:["happy to help","look into","make this right"] }
    ],
    sample:"Hi there, so sorry to hear that! That's definitely not the experience we want for you. Could you send us a DM with a photo and your order number? We'd love to look into this and make it right \ud83d\udc9b" },
  { prompt:"Write a caption for a behind-the-scenes photo of the client's small team packing orders, meant to build a personal connection with followers.",
    checklist:[
      { label:"Gives a personal, behind-the-scenes feel (not a sales pitch)", keywords:["team","behind the scenes","packing","hands","our"] },
      { label:"Sounds warm and genuine, not corporate", keywords:["love","thank you","grateful","proud","excited"] },
      { label:"Includes at least one relevant hashtag", keywords:["#"] }
    ],
    sample:"A little peek behind the curtain \ud83d\udc9b This is our small (but mighty) team hand-packing every single order that goes out the door. Thank you for supporting a small business \u2014 it means the world to us!\n\n#SmallBusiness #BehindTheScenes #PackingOrders" }
];

var LESSONS = [
  { id:"email-1", title:"Client Replies", skill:"Email Writing", category:"Communication", icon:"mail", type:"draft", data:[emailScenarios[0]], tool:"Google Workspace" },
  { id:"email-2", title:"Requests & Follow-ups", skill:"Email Writing", category:"Communication", icon:"mail", type:"draft", data:[emailScenarios[1], emailScenarios[2]], tool:"Google Workspace" },
  { id:"support-1", title:"Tone & De-escalation", skill:"Customer Support", category:"Communication", icon:"headset", type:"draft", data:supportScenarios.slice(0,3), tool:"Slack" },
  { id:"support-2", title:"Resolving Issues", skill:"Customer Support", category:"Communication", icon:"headset", type:"draft", data:supportScenarios.slice(3), tool:"Slack" },
  { id:"inbox-1", title:"Priority Signals", skill:"Inbox Management", category:"Organization", icon:"inbox", type:"quiz", data:inboxQuestions.slice(0,4), tool:"Google Workspace" },
  { id:"inbox-2", title:"Filtering Noise", skill:"Inbox Management", category:"Organization", icon:"inbox", type:"quiz", data:inboxQuestions.slice(4), tool:"Google Workspace" },
  { id:"dataentry-1", title:"Contact Lists", skill:"Data Entry", category:"Organization", icon:"keyboard", type:"dataentry", data:contactEntrySource, tool:"Google Workspace" },
  { id:"dataentry-2", title:"Order Records", skill:"Data Entry", category:"Organization", icon:"keyboard", type:"dataentry", data:orderEntrySource, tool:"QuickBooks" },
  { id:"calendar-1", title:"Finding a Slot", skill:"Calendar Scheduling", category:"Organization", icon:"calendar", type:"quiz", data:calendarQuestions.slice(0,2), tool:"Calendly" },
  { id:"calendar-2", title:"Handling Conflicts", skill:"Calendar Scheduling", category:"Organization", icon:"calendar", type:"quiz", data:calendarQuestions.slice(2), tool:"Calendly" },
  { id:"research-1", title:"Verifying Sources", skill:"Internet Research", category:"Research", icon:"search", type:"quiz", data:researchQuestions.slice(0,3) },
  { id:"research-2", title:"Organizing Findings", skill:"Internet Research", category:"Research", icon:"search", type:"quiz", data:researchQuestions.slice(3) },
  { id:"files-1", title:"Naming & Structure", skill:"File Organization", category:"Organization", icon:"folder", type:"quiz", data:filesQuestions.slice(0,3), tool:"Google Workspace" },
  { id:"files-2", title:"Team Habits", skill:"File Organization", category:"Organization", icon:"folder", type:"quiz", data:filesQuestions.slice(3), tool:"Google Workspace" },
  { id:"tools-1", title:"Communication & Scheduling Tools", skill:"VA Tools Quiz", category:"Assessment", icon:"clipboard", type:"quiz", data:toolsQuestions.slice(0,4) },
  { id:"tools-2", title:"Docs, Design & Money Tools", skill:"VA Tools Quiz", category:"Assessment", icon:"clipboard", type:"quiz", data:toolsQuestions.slice(4) },
  { id:"ecommerce-quiz-1", title:"Orders & Fulfillment", skill:"E-commerce Scenarios", category:"Assessment", icon:"cart", type:"quiz", data:ecommerceQuizQuestions.slice(0,4) },
  { id:"ecommerce-quiz-2", title:"Listings & Reviews", skill:"E-commerce Scenarios", category:"Assessment", icon:"cart", type:"quiz", data:ecommerceQuizQuestions.slice(4) },
  { id:"support-quiz-1", title:"SLAs & Tone", skill:"Support Scenarios", category:"Assessment", icon:"headset", type:"quiz", data:supportQuizQuestions.slice(0,4) },
  { id:"support-quiz-2", title:"Escalation & Consistency", skill:"Support Scenarios", category:"Assessment", icon:"headset", type:"quiz", data:supportQuizQuestions.slice(4) },
  { id:"admin-quiz-1", title:"Travel & Meetings", skill:"Admin Scenarios", category:"Assessment", icon:"briefcase", type:"quiz", data:adminQuizQuestions.slice(0,4) },
  { id:"admin-quiz-2", title:"Purchasing & Vendors", skill:"Admin Scenarios", category:"Assessment", icon:"briefcase", type:"quiz", data:adminQuizQuestions.slice(4) },
  { id:"social-quiz-1", title:"Timing & Engagement", skill:"Social Media Scenarios", category:"Assessment", icon:"megaphone", type:"quiz", data:socialQuizQuestions.slice(0,4) },
  { id:"social-quiz-2", title:"Hashtags & Campaigns", skill:"Social Media Scenarios", category:"Assessment", icon:"megaphone", type:"quiz", data:socialQuizQuestions.slice(4) },
  { id:"social-1", title:"Captions & Comments", skill:"Social Media Content", category:"Communication", icon:"megaphone", type:"draft", data:socialScenarios.slice(0,2), tool:"Canva" },
{ id:"social-2", title:"Handling Public Feedback", skill:"Social Media Content", category:"Communication", icon:"megaphone", type:"draft", data:socialScenarios.slice(2), tool:"Canva" }
];

var TRACKS = [
  { id:"ecommerce", title:"E-commerce VA", blurb:"Order support, product data, and customer messages for online stores.", icon:"keyboard",
    badge:"Easiest first niche", badgeVariant:"featured",
    hook:"Every online store needs this, so gigs are everywhere and your first badge usually takes under a week.",
    tasks:["Replying to customer emails", "Updating product listings", "Processing returns", "Tracking orders"],
    order:["dataentry-1","dataentry-2","support-1","support-2","inbox-1","inbox-2","files-1","files-2","tools-1","tools-2","ecommerce-quiz-1","ecommerce-quiz-2","email-1","email-2","research-1","research-2","calendar-1","calendar-2"] },
  { id:"support", title:"Customer Support VA", blurb:"Frontline chat, email, and ticket support for busy teams.", icon:"headset",
    badge:"High demand", badgeVariant:"neutral",
    hook:"If staying calm under pressure comes naturally to you, this role is almost always hiring.",
    tasks:["Answering chat & email questions", "Helping upset customers calmly", "Passing tricky issues to a manager", "Following up after a fix"],
    order:["support-1","support-2","inbox-1","inbox-2","email-1","email-2","research-1","research-2","tools-1","tools-2","support-quiz-1","support-quiz-2","files-1","files-2","calendar-1","calendar-2","dataentry-1","dataentry-2"] },
  { id:"admin", title:"General Admin VA", blurb:"Inbox, calendar, files, and day-to-day operations support.", icon:"folder",
    badge:"Great all-rounder", badgeVariant:"neutral",
    hook:"Good if you like variety \u2014 a steady, well-paid option once you're comfortable juggling tasks.",
    tasks:["Managing someone's calendar", "Sorting a full inbox", "Organizing shared files", "Booking flights & meetings"],
    order:["email-1","email-2","calendar-1","calendar-2","files-1","files-2","dataentry-1","dataentry-2","inbox-1","inbox-2","research-1","research-2","tools-1","tools-2","admin-quiz-1","admin-quiz-2","support-1","support-2"] },
  { id:"social", title:"Social Media VA", blurb:"Content tools, research, and client communication for social accounts.", icon:"clipboard",
    badge:"Growing fast", badgeVariant:"neutral",
    hook:"A creative starting point if you enjoy content over admin-style work.",
    tasks:["Scheduling posts ahead of time", "Writing captions", "Replying to comments & DMs", "Checking what's performing well"],
    order:["tools-1","tools-2","social-quiz-1","social-quiz-2","social-1","social-2","research-1","research-2","email-1","email-2","files-1","files-2","inbox-1","inbox-2","support-1","support-2","calendar-1","calendar-2","dataentry-1","dataentry-2"] }
];

var roleInterviewQuestions = {
  ecommerce: [
    { q:"How would you handle a spike in order-related messages during a flash sale?",
      tip:"Mention triaging by urgency, using templates for common questions, and flagging shipping delays proactively." },
    { q:"A customer says a product arrived damaged. Walk me through what you'd do.",
      tip:"Cover: apologize, gather order details/photos, follow the store's return policy, and confirm the resolution in writing." },
    { q:"How do you keep product and inventory data accurate across multiple sales channels?",
      tip:"Talk about a consistent update process, double-checking after bulk changes, and flagging mismatches quickly." },
    { q:"What would you do if you noticed a listing had the wrong price live on the site?",
      tip:"Show urgency: flag it immediately, note who needs to know, and mention it could be a costly mistake if left uncorrected." }
  ],
  support: [
    { q:"Tell me about a time you had to deliver bad news to a customer. How did you handle it?",
      tip:"Use a brief STAR structure \u2014 be direct but empathetic, and mention offering a path forward, not just the bad news." },
    { q:"How do you handle a support queue with tickets piling up?",
      tip:"Mention prioritizing by urgency/impact, using canned responses where appropriate, and communicating expected wait times." },
    { q:"What would you do if you didn't know the answer to a customer's question?",
      tip:"Say you'd be upfront about checking, set a timeframe to follow up, and never guess on things like refunds or policy." },
    { q:"How do you measure whether you're doing a good job in a support role?",
      tip:"Mention response time, resolution rate, and customer satisfaction \u2014 not just ticket volume." }
  ],
  admin: [
    { q:"How do you manage competing priorities from multiple people you support?",
      tip:"Talk about clarifying deadlines upfront, a visible task list, and communicating early if something can't be done in time." },
    { q:"Tell me about a time you caught a scheduling conflict before it became a problem.",
      tip:"Use STAR \u2014 emphasize double-checking calendars and communicating proactively." },
    { q:"How do you keep track of recurring tasks so nothing falls through the cracks?",
      tip:"Mention checklists, calendar reminders, or a task tool \u2014 a concrete system, not just \"I stay organized.\"" },
    { q:"What's your approach to managing someone else's inbox?",
      tip:"Cover triage rules, what you'd handle directly vs. flag, and keeping the owner in the loop without overwhelming them." }
  ],
  social: [
    { q:"How do you stay on brand voice when posting for a client you're new to?",
      tip:"Mention reviewing past posts, asking for brand guidelines, and confirming tone before publishing anything sensitive." },
    { q:"A post gets negative comments. What do you do?",
      tip:"Talk about assessing tone (troll vs. genuine concern), responding calmly, and looping in the client for anything serious." },
    { q:"How do you decide what content to post and when?",
      tip:"Mention a content calendar, audience activity times, and balancing promotional vs. engaging content." },
    { q:"How would you track whether a client's social strategy is working?",
      tip:"Mention engagement rate, follower growth, and clicks/conversions \u2014 tied to what the client actually cares about." }
  ]
};

var scenarioInterviewQuestions = [
  { q:"Walk me through what you'd do in your first week with a new client.",
    tip:"Cover: confirming access/tools, clarifying priorities, agreeing on communication style, and asking about deadlines." },
  { q:"A client hasn't paid an invoice that's now two weeks late. What do you do?",
    tip:"Stay professional: a polite reminder first, referencing the agreed terms, with a clear next step if it's still unpaid." },
  { q:"You realize you made a mistake that affected a client's deadline. What now?",
    tip:"Own it quickly, explain the fix and the new timeline, and mention what you'll change to prevent it happening again." },
  { q:"A client asks you to do something outside your agreed scope for free. How do you respond?",
    tip:"Be polite but clear: acknowledge the ask, and propose either an updated scope/rate or a boundary \u2014 don't just silently absorb it." },
  { q:"You're juggling two clients and both send urgent requests at the same time. What do you do?",
    tip:"Show a decision process: assess true urgency/impact, communicate honestly with both about timing, don't just guess." }
];

var toolsGuide = [
  { name:"Calendly", category:"Scheduling", desc:"A scheduling tool that shows your available time slots so clients can book a meeting themselves, instead of you trading several emails to find a time that works.", popular:true },
  { name:"Trello", category:"Project Management", desc:"A visual task board made of lists and cards (like To Do, In Progress, Done) that lets you and a client see exactly where a project stands without them having to ask for an update.", popular:true },
  { name:"Asana", category:"Project Management", desc:"A project management tool for organizing tasks, deadlines, and responsibilities across more than one project at a time \u2014 useful when you're juggling work for several clients or teams." },
  { name:"DocuSign", category:"Documents", desc:"An e-signature platform that lets you send a contract or agreement out for signing online, so nobody has to print it, sign by hand, and scan it back in." },
  { name:"Typeform", category:"Documents", desc:"A form-building tool for collecting information from clients or their customers, one question at a time, in a friendlier format than a plain spreadsheet or PDF form." },
  { name:"Loom", category:"Communication", desc:"A screen-recording tool that captures your screen, webcam, and voice together \u2014 handy for showing someone exactly how to do something instead of writing a long step-by-step email." },
  { name:"Slack", category:"Communication", desc:"A team messaging app organized into channels and threads, used for quick back-and-forth with a client or team without it getting buried in email.", popular:true },
  { name:"Zoom", category:"Communication", desc:"A video conferencing tool for hosting calls, meetings, and presentations online \u2014 one of the most common ways a client will want to talk to you face-to-face." },
  { name:"Grammarly", category:"Communication", desc:"A writing assistant that checks your spelling, grammar, and tone as you type, so emails and documents go out to clients typo-free and sounding professional." },
  { name:"1Password / LastPass", category:"Security", desc:"Password managers that securely store and share login credentials, so you and a client's team can access shared accounts without ever sending a password over text or chat." },
  { name:"Zapier", category:"Automation", desc:"An automation tool that connects different apps together, so an action in one app (like a new form submission) can automatically trigger a task in another \u2014 saving you from repeating the same manual step." },
  { name:"Canva", category:"Design", desc:"An easy-to-use design tool with ready-made templates for social posts, presentations, and other graphics \u2014 no design background needed to make something look polished.", popular:true },
  { name:"QuickBooks", category:"Finance", desc:"Accounting software for creating invoices, tracking expenses, and handling basic bookkeeping \u2014 common if your role involves billing or financial recordkeeping for a client." },
  { name:"Stripe", category:"Finance", desc:"An online payment platform that lets a business accept and track customer payments \u2014 you might use it to process a payment, issue a refund, or look up a transaction." },
  { name:"Google Workspace", category:"Files & Docs", desc:"Google's suite of tools (Docs, Sheets, Drive, Gmail, Calendar) for creating, storing, and sharing files online so a whole client team can access and edit them together.", popular:true },
  { name:"Dropbox", category:"Files & Docs", desc:"Cloud storage for saving and sharing files, especially useful for large files like videos or high-resolution images that would bounce back if attached directly to an email." },
  { name:"Shopify", category:"E-commerce", desc:"An e-commerce platform for running an online store \u2014 adding products, updating prices, managing inventory, and processing orders, all without needing to write any code." },
  { name:"WordPress", category:"Website & CMS", desc:"A content management system used to build and update websites \u2014 lets you edit a client's page text, images, or blog posts without needing a developer for every small change." },
  { name:"Squarespace", category:"Website & CMS", desc:"A website builder with a drag-and-drop visual editor, often used for simpler client websites where ease of use matters more than deep customization." },
  { name:"Notion", category:"Productivity", desc:"An all-in-one workspace for notes, documents, and databases \u2014 many teams use it to store SOPs, client information, and internal knowledge in one organized place." },
  { name:"Airtable", category:"Productivity", desc:"A tool that combines a spreadsheet with database features, letting you organize information like a client list or inventory in a way that's easier to filter, sort, and browse than a plain spreadsheet." },
  { name:"Toggl", category:"Productivity", desc:"A time-tracking tool for logging how long you spend on tasks \u2014 useful for reporting billable hours accurately when you're working with more than one client." },
  { name:"Mailchimp", category:"Marketing", desc:"An email marketing platform for designing and sending newsletters or promotional campaigns to a client's subscriber list, with built-in tracking for opens and clicks." },
  { name:"Buffer", category:"Social Media", desc:"A social media scheduling tool that lets you plan and queue up posts across multiple platforms in advance, publishing them from one dashboard instead of posting manually on each app." }
];

var jobTerms = [
  { term:"SOW (Scope of Work)", category:"Legal & Contracts", def:"A written document that spells out exactly what work is included in a project \u2014 the specific tasks, what you'll deliver, and the timeline. Clients use this so both sides agree on what's covered (and what isn't) before any work begins." },
  { term:"Retainer", category:"Legal & Contracts", def:"One way a client might choose to pay you: a set fee on a regular basis, usually monthly, in exchange for a set number of hours or ongoing availability, instead of paying separately for each task." },
  { term:"NDA (Non-Disclosure Agreement)", category:"Legal & Contracts", def:"A legal agreement some clients will ask you to sign before sharing sensitive information with you. It means you agree not to share their private details \u2014 like business plans, customer data, or internal processes \u2014 with anyone outside the agreement." },
  { term:"Scope creep", category:"Legal & Contracts", def:"What happens when a project slowly grows beyond what was originally agreed \u2014 extra tasks or requests get added bit by bit \u2014 without the pay or timeline being adjusted to match the added work. Worth watching for once you're working with a client." },
  { term:"Invoice terms (e.g. Net 30)", category:"Legal & Contracts", def:"The agreed deadline for a client to pay an invoice, usually written as \"Net\" followed by a number of days \u2014 for example, Net 30 means payment is due within 30 days of the invoice date." },

  { term:"Independent contractor", category:"Work Setup", def:"The most common way VAs are classified: a self-employed worker who provides services to one or more clients without being on their payroll as an employee. It means you'd handle your own taxes and wouldn't receive employee benefits from a client." },
  { term:"Freelance vs. contract", category:"Work Setup", def:"Two similar but slightly different working styles you might come across: freelance work is usually project-based and self-directed, often for multiple clients at once, while a contract role typically means set hours with one client for a fixed period of time." },
  { term:"Trial period", category:"Work Setup", def:"A short stretch of work at the start of a new working relationship, ideally paid, where both you and a client get to confirm it's a good fit before committing to something longer-term." },
  { term:"Async communication", category:"Work Setup", def:"Communicating without expecting an immediate reply, such as leaving a detailed message someone can respond to later. This becomes the norm once you're working with a client in a different time zone, since you won't always be online at the same time." },
  { term:"Bandwidth", category:"Work Setup", def:"A casual way people describe how much time or mental capacity they currently have available. If a client ever asks about your bandwidth, they're asking whether you have room to take on more work." },
  { term:"Time blocking", category:"Work Setup", def:"A time-management technique where you schedule specific chunks of your calendar for specific tasks, rather than working from an open-ended to-do list. Helpful once you're balancing real client work with your own schedule." },

  { term:"Onboarding", category:"Client Process", def:"What happens at the very start of a new working relationship with a client \u2014 getting access to their tools and accounts, learning their expectations, and getting any training you need before starting the actual work." },
  { term:"Turnaround time", category:"Client Process", def:"How long it takes to complete and hand off a task once it's assigned to you. Clients will often ask about this upfront, so it's worth having a realistic answer ready." },
  { term:"Deliverable", category:"Client Process", def:"A specific, finished piece of work you hand off to a client \u2014 could be a report, a design file, a written draft, or anything else that marks a task as complete." },
  { term:"Escalation", category:"Client Process", def:"Passing an issue up to someone with more authority or expertise, like a manager or specialist, when it's outside what you're able to resolve on your own. A normal part of most jobs, not a sign of failure." },
  { term:"Point of contact", category:"Client Process", def:"The main person a client or team is supposed to reach out to about a specific task or project. If you're ever made someone's point of contact, it means their questions and requests should come to you first." },

  { term:"KPI (Key Performance Indicator)", category:"Tools & Metrics", def:"A measurable value used to track how well something is performing against a goal \u2014 for example, average response time or number of tasks completed \u2014 so progress can be judged with actual numbers instead of just a feeling." },
  { term:"CRM (Customer Relationship Management)", category:"Tools & Metrics", def:"Software used to track and manage a company's contacts, leads, and client interactions in one place, so anyone on the team can see the history of communication with a given customer or prospect." },

  { term:"Portfolio", category:"Job Hunting", def:"A collection of work samples \u2014 documents, designs, or write-ups \u2014 that shows a potential client what you can do. Especially useful when you don't have formal work history yet, since you can build sample pieces on your own." },
  { term:"Cover letter / Proposal", category:"Job Hunting", def:"A short message you send alongside a job application explaining why you're a good fit for that specific role, rather than a generic copy-pasted pitch." },
  { term:"Screening call", category:"Job Hunting", def:"A brief early interview, often 15\u201320 minutes, used to check basic fit before moving to a longer or more detailed interview. Usually your first real conversation with a potential client." },
  { term:"Rate / Hourly rate", category:"Job Hunting", def:"The amount you charge per hour of work. Clients will often ask for this directly during the hiring process, so it helps to have a number in mind before you're asked." },
  { term:"Job post / Gig", category:"Job Hunting", def:"A listing describing work a client needs done \u2014 posted on freelance marketplaces, VA agencies, or social platforms \u2014 that you can apply or respond to." }
];

var JOB_TERM_GROUPS = ["Legal & Contracts", "Work Setup", "Client Process", "Tools & Metrics"];

var jobPlatforms = [
  {name: "Freelance marketplaces", examples: "e.g. Upwork, Fiverr, Freelancer", desc: "Find VA gigs ranging from one-off tasks to long-term contracts. Competition can be high, so tailor your profile and proposal to each client."},
  {name: "VA staffing agencies", examples: "e.g. Remote VA, BruntWork, Athena", desc: "These agencies recruit and match Filipino VAs with clients. The hiring process may include screening, assessments, and interviews before placement."},
  {name: "Filipino VA job platforms", examples: "e.g. OnlineJobs.ph, VirtualStaff.ph", desc: "Platforms focused on connecting Filipino remote workers with employers. Look for VA, admin, customer support, e-commerce, and other remote roles."},
  {name: "Direct outreach", examples: "e.g. LinkedIn, referrals, local businesses", desc: "Reach out directly to business owners or potential clients who may need help, even if they haven't posted a VA job. A short, personalized message works better than a generic pitch."}
];