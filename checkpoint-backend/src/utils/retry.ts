export async function retryOperation<T>(
  operation: () => Promise<T>,
  retries: number = 3,
  delay: number = 500
): Promise<T> {
  try {
    return await operation();
  } catch (error: any) {
    if (retries <= 0) throw error;

    console.warn(`⚠️ Operation failed. Retrying in ${delay}ms... (${retries} left)`);
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Exponential backoff: increase delay
    return retryOperation(operation, retries - 1, delay * 2);
  }
}