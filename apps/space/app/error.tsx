// ui
import { Button } from "@makeplandy/propel/components/button";

function ErrorPage() {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="grid h-screen place-items-center bg-surface-1 p-4">
      <div className="space-y-8 text-center">
        <div className="space-y-2">
          <h3 className="text-h6-semibold">Yikes! That doesn{"'"}t look good.</h3>
          <p className="mx-auto text-body-xs-regular text-secondary md:w-1/2">
            That crashed Plandy, pun intended. No worries, though. Our engineers have been notified. If you have more
            details, please write to{" "}
            <a href="mailto:support@plandy.so" className="text-accent-primary">
              support@plandy.so
            </a>{" "}
            or on our{" "}
            <a href="https://forum.plandy.so" target="_blank" className="text-accent-primary" rel="noopener noreferrer">
              Forum
            </a>
            .
          </p>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Button variant="primary" size="md" stretch="auto" label="Refresh" onClick={handleRetry} />
          {/* <Button variant="secondary" size="lg" onClick={() => {}}>
            Sign out
          </Button> */}
        </div>
      </div>
    </div>
  );
}

export default ErrorPage;
