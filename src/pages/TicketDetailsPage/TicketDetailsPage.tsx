import React,{useState} from "react"
import { useParams } from "react-router-dom"
import { getTicketById } from "../../api/tickets.api"
import { useDispatch, useSelector } from "react-redux"
import { selectSelectedTicket, } from "../../store/tickets/tickets.selectors"
import { setSelectedTicket,ticketsFailure,} from "../../store/tickets/tickets.slice"
import { useEffect } from "react"
import { AddCommentForm } from "../../components/comments/AddCommentForm"
import {CommentsList} from"../../components/comments/CommentsList"
import {selectUserRole} from"../../store/auth/auth.selectors"
import UpdateTicketForm from "../../components/tickets/UpdateTicketForm"
import { useNavigate } from "react-router-dom"
import TicketDelete  from "../../components/tickets/TicketDelete"
import { PATHS } from "../../routes/paths"
import { logout } from "../../store/auth/auth.slice"
import Loader from "../../components/common/Loader"
import ErrorState from "../../components/common/ErrorState"
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  Stack,
  Fade,
  Grid,
  Paper
} from "@mui/material"
import {
  Edit,
  Comment as CommentIcon,
  Add,
  ArrowBack
} from "@mui/icons-material"
import { motion } from "framer-motion"

const MotionBox = motion(Box)

import { formatDate } from "../../utils/format"

export default function TicketDetailsPage() {
	const navigate = useNavigate();
	const { id } = useParams<{ id: string }>();
	const dispatch = useDispatch();
	const ticket = useSelector(selectSelectedTicket);
	const [showUpdateForm, setShowUpdateForm] = useState(false);
	const [refreshComments, setRefreshComments] = useState(0);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>("");
	const role = useSelector(selectUserRole);

	const loadTicket = () => {
		if (!id) return;
		setLoading(true);
		setError("");
		getTicketById(id)
			.then((ticket) => {
				dispatch(setSelectedTicket(ticket));
			})
			.catch((error) => {
				console.error("Failed to load ticket", error);
				setError("Failed to load ticket details");
				dispatch(ticketsFailure(error));
			})
			.finally(() => setLoading(false));
	};


	useEffect(() => {
		loadTicket();
		return () => {
			dispatch(setSelectedTicket(null));
		};
	}, [id, dispatch]);


	return (
		<Fade in={true} timeout={600}>
			<Container maxWidth="xl">
				<Loader isLoading={loading}>
					{error ? (
						<ErrorState message={error} onRetry={loadTicket} />
					) : ticket ? (
						<Box>
							<MotionBox 
								initial={{ opacity: 0, y: -20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5 }}
								sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}
							>
								<Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
									<Button 
										startIcon={<ArrowBack />} 
										onClick={() => navigate(-1)}
										sx={{ color: 'text.secondary' }}
									>
										Back
									</Button>
									<Box>
										<Typography variant="h4" fontWeight={700} sx={{ color: "#111827" }}>
											Ticket #{ticket.id}
										</Typography>
										<Typography variant="body2" color="text.secondary">
											View and manage ticket details
										</Typography>
									</Box>
								</Box>
								<Stack direction="row" spacing={1}>
									{role !== "customer" && (
										<Button
											variant="contained"
											startIcon={<Edit />}
											onClick={() => setShowUpdateForm(true)}
										>
											Edit Ticket
										</Button>
									)}
									{role === "admin" && <TicketDelete ticketId={String(ticket.id)} />}
								</Stack>
							</MotionBox>

							<Grid container spacing={3}>
								<Grid size={{ xs: 12, md: 8 }}>
									<Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, mb: 3 }}>
										<CardContent sx={{ p: 3 }}>
											<Typography variant="h5" gutterBottom fontWeight={600} color="text.primary">
												{ticket.subject}
											</Typography>
											<Typography variant="body1" color="text.secondary" sx={{ mb: 3, whiteSpace: 'pre-wrap' }}>
												{ticket.description}
											</Typography>

											<Divider sx={{ my: 3 }} />

											<Grid container spacing={3}>
												<Grid size={{ xs: 6, sm: 3 }}>
													<Typography variant="caption" color="text.secondary" fontWeight={600}>STATUS</Typography>
													<Box sx={{ mt: 1 }}>
														<Chip 
															label={ticket.status_name} 
															size="small"
															sx={{ 
																fontWeight: 600, 
																bgcolor: ticket.status_name === 'Open' ? '#eff6ff' : ticket.status_name === 'Closed' ? '#f3f4f6' : '#f0fdf4',
																color: ticket.status_name === 'Open' ? '#1d4ed8' : ticket.status_name === 'Closed' ? '#374151' : '#15803d',
																borderRadius: 1.5,
															}}
														/>
													</Box>
												</Grid>
												<Grid size={{ xs: 6, sm: 3 }}>
													<Typography variant="caption" color="text.secondary" fontWeight={600}>PRIORITY</Typography>
													<Box sx={{ mt: 1 }}>
														<Chip 
															label={ticket.priority_name} 
															size="small"
															sx={{ 
																fontWeight: 600, 
																bgcolor: ticket.priority_name === 'High' ? '#fef2f2' : ticket.priority_name === 'Medium' ? '#fffbeb' : '#f0fdf4',
																color: ticket.priority_name === 'High' ? '#b91c1c' : ticket.priority_name === 'Medium' ? '#b45309' : '#15803d',
																borderRadius: 1.5,
															}}
														/>
													</Box>
												</Grid>
											{(role === "admin" || role === "agent") && (
												<>
												<Grid size={{ xs: 6, sm: 3 }}>
													<Typography variant="caption" color="text.secondary" fontWeight={600}>ASSIGNED TO</Typography>
													<Typography variant="body2" fontWeight={500} sx={{ mt: 1 }}>
														{ticket.assigned_to || "Unassigned"}
													</Typography>
												</Grid>
												<Grid size={{ xs: 6, sm: 3 }}>
													<Typography variant="caption" color="text.secondary" fontWeight={600}>CREATED BY</Typography>
													<Typography variant="body2" fontWeight={500} sx={{ mt: 1 }}>
														{ticket.created_by}
													</Typography>
												</Grid>
												</>
												)}
												<Grid size={{ xs: 6, sm: 3 }}>
													<Typography variant="caption" color="text.secondary" fontWeight={600}>CREATED AT</Typography>
													<Typography variant="body2" sx={{ mt: 1 }}>
														{formatDate(ticket.created_at)}
													</Typography>
												</Grid>
												<Grid size={{ xs: 6, sm: 3 }}>
													<Typography variant="caption" color="text.secondary" fontWeight={600}>UPDATED AT</Typography>
													<Typography variant="body2" sx={{ mt: 1 }}>
														{ticket.updated_at ? formatDate(ticket.updated_at) : "N/A"}
													</Typography>
												</Grid>
											</Grid>
										</CardContent>
									</Card>

									<Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
										<CardContent sx={{ p: 3 }}>
											<Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
												<Typography variant="h6" fontWeight={600}>
													<CommentIcon sx={{ verticalAlign: "middle", mr: 1, fontSize: 20, color: 'text.secondary' }} />
													Comments
												</Typography>
											</Box>
											
											<CommentsList ticketId={String(ticket.id)} refreshTrigger={refreshComments} />

											<Box sx={{ mt: 3 }}>
												<AddCommentForm 
													ticketId={String(ticket.id)} 
													onCommentAdded={() => setRefreshComments(prev => prev + 1)}
												/>
											</Box>
										</CardContent>
									</Card>
								</Grid>
								
								<Grid size={{ xs: 12, md: 4 }}>
									{/* Sidebar content could go here if needed */}
								</Grid>
							</Grid>

							<Dialog 
								open={showUpdateForm} 
								onClose={() => setShowUpdateForm(false)}
								maxWidth="sm"
								fullWidth
							>
								<DialogTitle>Edit Ticket</DialogTitle>
								<DialogContent>
									<UpdateTicketForm 
										ticketId={String(ticket.id)} 
										userRole={role || "customer"}
										onClose={() => setShowUpdateForm(false)} 
									/>
								</DialogContent>
							</Dialog>
						</Box>
					) : null}
				</Loader>
			</Container>
		</Fade>
	)
}


