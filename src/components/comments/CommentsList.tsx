import React,{useState} from 'react';
import { getCommentsByTicketId } from '../../api/comments.api';
import type { Comment } from "../../types/comment";
import { useEffect } from 'react';
import Loader from '../common/Loader';
import EmptyState from '../common/EmptyState';
import ErrorState from '../common/ErrorState';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../../store/auth/auth.selectors';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Chip
} from "@mui/material"
import { AccountCircle, AdminPanelSettings, SupportAgent, Person } from "@mui/icons-material"

interface CommentsListProps {
    ticketId: string;
    refreshTrigger?: number;
}

import { formatDate } from "../../utils/format"

export const CommentsList: React.FC<CommentsListProps> = ({ ticketId, refreshTrigger }) => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const currentUser = useSelector(selectCurrentUser);
    
    const loadComments = () => {
        setLoading(true);
        setError("");
        getCommentsByTicketId(ticketId)
            .then((data) => {
                setComments(data);
            })
            .catch((err) => {
                console.error("Failed to load comments", err);
                setError(err.message || 'Failed to load comments');
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadComments();
    }, [ticketId, refreshTrigger]);

    return (
        <Box>
            <Loader isLoading={loading}>
                {error ? (
                    <ErrorState message={error} onRetry={loadComments} />
                ) : comments.length === 0 ? (
                    <EmptyState message="No comments yet. Be the first to comment!" />
                ) : (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {comments.map((comment) => {
                            const isAdmin = comment.author_email.includes('admin')
                            const isAgent = comment.author_email.includes('agent')
                            const isStaff = isAdmin || isAgent
                            
                            // Staff (Admin/Agent) on Right, Customer on Left
                            const alignRight = isStaff
                            
                            const roleColor = isAdmin ? '#ef4444' : isAgent ? '#64748b' : '#22c55e'
                            const RoleIcon = isAdmin ? AdminPanelSettings : isAgent ? SupportAgent : Person

                            return (
                                <Box 
                                    key={comment.id}
                                    sx={{ 
                                        display: "flex",
                                        gap: 1.5,
                                        alignItems: "flex-end",
                                        flexDirection: alignRight ? "row-reverse" : "row",
                                        alignSelf: alignRight ? "flex-end" : "flex-start",
                                        width: "100%",
                                    }}
                                >
                                    <Avatar sx={{ 
                                        bgcolor: roleColor,
                                        width: 32,
                                        height: 32,
                                        mb: 0.5
                                    }}>
                                        <RoleIcon sx={{ fontSize: 18 }} />
                                    </Avatar>
                                    <Box sx={{ 
                                        display: "flex", 
                                        flexDirection: "column", 
                                        alignItems: alignRight ? "flex-end" : "flex-start",
                                        maxWidth: "75%",
                                        minWidth: 0 
                                    }}>
                                        <Box sx={{ 
                                            display: "flex", 
                                            alignItems: "center", 
                                            gap: 1, 
                                            mb: 0.5,
                                            flexDirection: alignRight ? "row-reverse" : "row",
                                            px: 1
                                        }}>
                                            <Typography variant="caption" fontWeight={600} sx={{ color: "#6b7280" }}>
                                                {comment.author_name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>
                                                {formatDate(comment.created_at)}
                                            </Typography>
                                        </Box>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 2,
                                                px: 2.5,
                                                bgcolor: "#f3f4f6", // Uniform gray color for everyone
                                                color: "#1f2937",
                                                borderRadius: "20px",
                                                borderBottomRightRadius: alignRight ? "4px" : "20px",
                                                borderBottomLeftRadius: alignRight ? "20px" : "4px",
                                                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                                                position: "relative",
                                            }}
                                        >
                                            <Typography variant="body2" sx={{ 
                                                whiteSpace: 'pre-wrap',
                                                lineHeight: 1.5,
                                            }}>
                                                {comment.content}
                                            </Typography>
                                        </Paper>
                                    </Box>
                                </Box>
                            )
                        })}
                    </Box>
                )}
            </Loader>
        </Box>
    )
}
