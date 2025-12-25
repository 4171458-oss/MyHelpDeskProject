// AddCommentForm
import React from "react";
import {useForm} from 'react-hook-form';
import {addCommentToTicket} from "../../api/comments.api";
import type { Comment } from "../../types/comment";
import {
  Box,
  TextField,
  Button,
  Paper
} from "@mui/material"
import { Send } from "@mui/icons-material"
import { toast } from "react-toastify"

type AddCommentFormProps = {
  ticketId: string;
  onClose?: () => void;
  onCommentAdded?: () => void;
}
export const AddCommentForm: React.FC<AddCommentFormProps> = ({ ticketId, onClose, onCommentAdded }: AddCommentFormProps) => {
    
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<{ content: string }>();

    const onSubmit = async (data : { content: string }) => {
        try {
            await addCommentToTicket(ticketId, { content: data.content } as Comment);
            reset();
            onCommentAdded && onCommentAdded();
            // onClose && onClose(); // Keep form open for chat-like experience
        } catch (error) {
            toast.error("Failed to add comment", {
                position: "top-right",
            });
        }
    };
    return (
        <Paper elevation={0} sx={{ p: 3, mt: 2, border: '1px solid #e5e7eb', borderRadius: 2 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <TextField
                        label="Add a comment"
                        multiline
                        rows={4}
                        fullWidth
                        disabled={isSubmitting}
                        placeholder="Type your message here..."
                        error={!!errors.content}
                        helperText={errors.content?.message}
                        {...register("content", {
                            required: "Content is required",
                            minLength: { value: 1, message: "Minimum length is 1" },
                            maxLength: { value: 1000, message: "Maximum length exceeded" },
                        })}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                bgcolor: '#fafbfc',
                            }
                        }}
                    />
                    <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                        {onClose && (
                            <Button
                                variant="outlined"
                                onClick={onClose}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </Button>
                        )}
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={isSubmitting}
                            startIcon={<Send />}
                        >
                            {isSubmitting ? "Sending..." : "Send"}
                        </Button>
                    </Box>
                </Box>
            </form>
        </Paper>
    )
}

