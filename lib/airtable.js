import Airtable from "airtable";

export async function submitToAirtable(formData) {
  try {
    const base = new Airtable({
      apiKey: process.env.AIRTABLE_TOKEN
    }).base(process.env.NEXT_PUBLIC_AIRTABLE_BASE_ID);

    const tableName =
      process.env.NEXT_PUBLIC_AIRTABLE_TABLE_NAME || "Form_Submissions";

    const fields = {
      "Submitted At": new Date().toISOString(),
      Status: "New",
      ...formData
    };

    const record = await base(tableName).create([{ fields }]);

    return { success: true, record: record[0] };
  } catch (error) {
    console.error("Airtable error:", error);
    throw error;
  }
}
