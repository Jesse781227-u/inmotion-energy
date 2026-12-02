import type { CompanyProfile } from "@/lib/types";

export const company: CompanyProfile = {
  name: "Inmotion Energy Limited",
  shortName: "Inmotion Energy",
  legalName: "Inmotion Energy Limited",
  tagline: "Powering the development of tomorrow's energy assets.",
  address: {
    line1: "33 Kumasi Crescent",
    line2: "Wuse 2",
    city: "Abuja",
    state: "FCT",
    postalCode: "904101",
    country: "Nigeria",
  },
  phone: "+234 811 202 0002",
  phoneHref: "+2348112020002",
  hours: [
    { days: "Monday – Thursday", time: "9:00 AM – 5:00 PM" },
    { days: "Friday", time: "9:00 AM – 3:00 PM" },
  ],
  businessAreas: [
    "Development of Oil & Gas Assets",
    "Exploration",
    "Oil & Gas Services",
  ],
  coordinates: { lat: 9.077, lng: 7.464 },
};

export const companyAddressLines = [
  company.address.line1,
  `${company.address.line2}, ${company.address.city} ${company.address.postalCode}`,
  `${company.address.state}, ${company.address.country}`,
];

export const enquiryDisclosure =
  "Demonstration form: your enquiry is validated and captured in this browser only. It is not emailed, stored on a server or shared with Inmotion Energy.";

export const equipmentDisclosure =
  "Illustrative catalogue. Product names, manufacturers, models and specifications are fictional demonstration data and do not represent equipment owned, supplied or endorsed by Inmotion Energy.";

export const projectDisclosure =
  "Illustrative project. This case study is fictional demonstration content and is not an Inmotion Energy project, client relationship or completed scope of work.";

export const articleDisclosure =
  "Illustrative editorial. This article is demonstration content written for the website concept and is not an official Inmotion Energy publication.";
