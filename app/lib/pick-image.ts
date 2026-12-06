// Android can recreate the activity (permission dialog, aggressive task managers) right before the
// picker opens, which rejects the first launch with "unregistered ActivityResultLauncher".
// The launcher registers a moment later, so one short wait and retry is enough.
export async function launchWithRetry<T>(launch: () => Promise<T>): Promise<T> {
  try {
    return await launch();
  } catch (error) {
    if (!/unregistered ActivityResultLauncher/i.test(String((error as Error)?.message))) throw error;
    await new Promise((resolve) => setTimeout(resolve, 700));
    return launch();
  }
}
