import { z } from "zod";

export const fileAttachmentSchema = z.object({
  name: z.string(),
  type: z.string(),
  size: z.number().optional(),
  data: z.string(),
});

export const assistantChatSchema = z.object({
  message: z.string().max(2000, "Message cannot exceed 2000 characters"),
  attachments: z.array(fileAttachmentSchema).optional(),
  context: z
    .object({
      targetRole: z.string().optional(),
      currentResumeId: z.string().optional(),
      name: z.string().optional(),
      sessionMode: z.string().optional(),
      history: z
        .array(
          z.object({
            sender: z.enum(["user", "assistant", "ai"]),
            text: z.string(),
          })
        )
        .optional(),
    })
    .optional(),
});

export type FileAttachmentInput = z.infer<typeof fileAttachmentSchema>;
export type AssistantChatInput = z.infer<typeof assistantChatSchema>;

