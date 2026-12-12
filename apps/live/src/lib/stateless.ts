import type { onStatelessPayload } from "@hocuspocus/server";
import { DocumentCollaborativeEvents } from "@plandy/editor/lib";
import type { TDocumentEventsServer } from "@plandy/editor/lib";

/**
 * Broadcast the client event to all the clients so that they can update their state
 * @param param0
 */
export const onStateless = async ({ payload, document, connection }: onStatelessPayload) => {
  const response = DocumentCollaborativeEvents[payload as TDocumentEventsServer]?.client;
  // A read-only connection may not announce page events to the other clients.
  if (response && !connection.readOnly) {
    document.broadcastStateless(response);
  }
};
