const BASE_URL = "https://fitness-app-seven-beryl.vercel.app/api";

export async function getCustomers() {
  try {
    const res = await fetch(`${BASE_URL}/customers`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Customer API Error:", error);
    return { success: false };
  }
}

export async function getTrainers() {
  try {
    const res = await fetch(`${BASE_URL}/trainers`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Trainer API Error:", error);
    return { success: false };
  }
}
