import React from "react"
import {createTicket} from "../../api/tickets.api"
import {useNavigate} from "react-router-dom"
import {PATHS} from"../../routes/paths"
import type {TicketCreateRequest} from"../../types/ticket"
import { logout } from "../../store/auth/auth.slice"
import {useForm} from"react-hook-form"
import {useDispatch} from"react-redux"
import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Fade,
  Zoom
} from "@mui/material"
import { Add } from "@mui/icons-material"
import { toast } from "react-toastify"
import Swal from "sweetalert2"

export default function NewTicketPage(){
	const navigate=useNavigate();
	const dispatch=useDispatch();
	const userDispatch=useDispatch();
	const {
			register,
			handleSubmit,
			formState:{errors,isSubmitting},
		}=useForm<TicketCreateRequest>()
	const onSubmit=async(data:TicketCreateRequest)=>{
		try{
			await createTicket(data);
			await Swal.fire({
				title: 'Success!',
				text: 'Ticket created successfully',
				icon: 'success',
				confirmButtonColor: '#10b981',
				timer: 2000,
				timerProgressBar: true
			});
			navigate(PATHS.TICKETS);
		}catch(error){
			console.error("Failed to create ticket",error);
			toast.error("Failed to create ticket");
		}
	};
	return(
		<Fade in={true} timeout={600}>
			<Container maxWidth="md">
				<Box sx={{ mb: 4 }}>
				<Typography variant="h4" gutterBottom fontWeight={600}>
					<Add sx={{ verticalAlign: "middle", mr: 1 }} />
					New Ticket
				</Typography>
				<Typography variant="body2" color="text.secondary">
					Create a new support ticket
				</Typography>
				</Box>

				<Zoom in={true} timeout={400}>
					<Card elevation={4}>
				<CardContent sx={{ p: 4 }}>
					<form onSubmit={handleSubmit(onSubmit)}>
						<Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
							<TextField
								label="Subject"
								fullWidth
								disabled={isSubmitting}
								error={!!errors.subject}
								helperText={errors.subject?.message}
								{...register("subject",{
									required:"Subject is required",
									minLength:{value:2,message:"Minimum length is 2"},
									maxLength:{value:256,message:"Maximum length exceeded"},
								})}
							/>

							<TextField
								label="Description"
								fullWidth
								multiline
								rows={6}
								disabled={isSubmitting}
								error={!!errors.description}
								helperText={errors.description?.message}
								{...register("description",{
									required:"Description is required",
									minLength:{value:5,message:"Minimum length is 5"},
									maxLength:{value:2000,message:"Maximum length exceeded"},
								})}
							/>

							<Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
								<Button
									variant="outlined"
									onClick={() => navigate(-1)}
									disabled={isSubmitting}
								>
									Cancel
								</Button>
								<Button
									type="submit"
									variant="contained"
									disabled={isSubmitting}
									startIcon={<Add />}
								>
									{isSubmitting ? "Creating..." : "Create Ticket"}
								</Button>
							</Box>
						</Box>
					</form>
					</CardContent>
				</Card>
			</Zoom>
		</Container>
	</Fade>
	);
}


