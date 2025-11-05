'use server';

interface SummarizeResponse {
  success: boolean;
  data?: any;
  error?: string;
}

async function summerize(
  _: SummarizeResponse | null,
  formData: FormData
): Promise<SummarizeResponse> {
  const paragraph = formData.get('paragraph') as string;
  const API_URL: string | undefined = import.meta.env.VITE_API_BASE_URL;

  try {
    const res = await fetch(`${API_URL}/summerize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paragraph }),
    });

    if (!res.ok) {
      return {
        success: false,
        error: 'error fetching the generative paragraph',
      };
    }

    const data = await res.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.log((error as Error).message);
    return {
      success: false,
      error: 'Error in fetching summerized data',
    };
  }
}

async function rewrite(
  _: SummarizeResponse | null,
  formData: FormData
): Promise<SummarizeResponse> {
  const paragraph = formData.get('paragraph') as string;
  const API_URL: string | undefined = import.meta.env.VITE_API_BASE_URL;

  try {
    const res = await fetch(`${API_URL}/rewrite`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paragraph }),
    });

    if (!res.ok) {
      return {
        success: false,
        error: 'error fetching the generative paragraph',
      };
    }

    const data = await res.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.log((error as Error).message);
    return {
      success: false,
      error: 'Error in fetching rewritten data',
    };
  }
}

export { summerize, rewrite };
