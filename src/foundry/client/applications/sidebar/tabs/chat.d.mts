import type { Identity } from "#utils";
import type HandlebarsApplicationMixin from "../../api/handlebars-application.d.mts";
import type AbstractSidebarTab from "../sidebar-tab.d.mts";

declare module "#configuration" {
  namespace Hooks {
    interface ApplicationV2Config {
      ChatLog: ChatLog.Any;
    }
  }
}

/**
 * The sidebar chat tab.
 * @remarks TODO: Stub
 */
declare class ChatLog<
  RenderContext extends ChatLog.RenderContext = ChatLog.RenderContext,
  Configuration extends ChatLog.Configuration = ChatLog.Configuration,
  RenderOptions extends ChatLog.RenderOptions = ChatLog.RenderOptions,
> extends HandlebarsApplicationMixin(AbstractSidebarTab)<RenderContext, Configuration, RenderOptions> {
  /**
   * Trigger a notification that alerts the user visually and audibly of new chat activity.
   * @param message - The created or updated message.
   * @param options - Notification options.
   */
  notify(message: ChatMessage.Implementation, options?: ChatLog.NotifyOptions): void;

  /**
   * Render a batch of additional messages, prepending them to the top of the log.
   * @param size - The batch size.
   */
  renderBatch(size: number): Promise<void>;
}

declare namespace ChatLog {
  interface Any extends AnyChatLog {}
  interface AnyConstructor extends Identity<typeof AnyChatLog> {}

  interface NotifyOptions {
    /** The existing rendered chat card, if it exists. */
    existing?: HTMLElement | null | undefined;

    /** Whether this is a new message. */
    newMessage?: boolean | undefined;
  }

  interface RenderContext extends HandlebarsApplicationMixin.RenderContext, AbstractSidebarTab.RenderContext {}
  interface Configuration extends HandlebarsApplicationMixin.Configuration, AbstractSidebarTab.Configuration {}
  interface RenderOptions extends HandlebarsApplicationMixin.RenderOptions, AbstractSidebarTab.RenderOptions {}
}

declare abstract class AnyChatLog extends ChatLog<ChatLog.RenderContext, ChatLog.Configuration, ChatLog.RenderOptions> {
  constructor(...args: never);
}

export default ChatLog;
