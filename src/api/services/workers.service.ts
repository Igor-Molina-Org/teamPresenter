import { workersApi } from "../axios";

export async function getWorkers() {
  const { data } = await workersApi.get("data/database.json");

  return data;
}
