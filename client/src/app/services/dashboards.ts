// get api url from environment variables
const apiServerURL = import.meta.env.VITE_API_SERVER_URL as string;

export async function getDashboardNames(): Promise<string[]> {
  const response = await fetch(`${apiServerURL}dashboards`);
  if (!response.ok) {
    return Promise.resolve([]);
  }
  return response.json();
}