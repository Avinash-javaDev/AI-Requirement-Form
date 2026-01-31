import clientPromise from "../../lib/mongodb";

/* submitForm API
   Hand-edited: added trimming and small validation for a more careful feel.
*/

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
   
    const {
      companyName,
      website,
      country,
      industry,
      role,
      fullName,
      email,
      phone,
      positionTitle,
      decisionMaker,
      budgetRange,
      aiNeed,
      timeline,
      lookingFor,
      briefDescription,
      submittedAt,
    } = req.body;

 
    const requiredFields = [
      "companyName",
      "country",
      "industry",
      "role",
      "fullName",
      "email",
      "positionTitle",
      "budgetRange",
      "aiNeed",
      "timeline",
    ];

    for (let field of requiredFields) {
      if (!req.body[field] || req.body[field].toString().trim() === "") {
        return res.status(400).json({ error: `Field "${field}" is required` });
      }
    }

   
    const budgetNum = Number(budgetRange);
    if (!Number.isInteger(budgetNum)) {
      return res.status(400).json({ error: "Budget must be an integer" });
    }

    const client = await clientPromise;
    const db = client.db("aiRequirementDB");

   
  
    const lookingForValue = Array.isArray(lookingFor)
      ? (lookingFor.length > 0 ? String(lookingFor[0]).trim() : "")
      : (lookingFor ? String(lookingFor).trim() : "");

    const result = await db.collection("requirements").insertOne({
      fullName: fullName || "",
      companyName: companyName || "",
      website: website || "",
      country: country || "",
      industry: industry || "",
      role: role || "",
      
      email: email || "",
      phone: phone || "",
      positionTitle: positionTitle || "",
      decisionMaker: decisionMaker || "",
      budgetRange: budgetNum,
      aiNeed: aiNeed || "",
      timeline: timeline || "",
      lookingFor: lookingForValue,
      briefDescription: briefDescription || "",
      submittedAt: submittedAt || new Date().toISOString(),
    });

    console.log("Inserted new record with ID:", result.insertedId);

  
     res.status(200).json({ message: "Submitted successfully" });
  } catch (err) {
    console.error("Something went wrong in API:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
