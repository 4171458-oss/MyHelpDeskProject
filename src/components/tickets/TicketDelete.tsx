import { deleteTicket } from "../../api/tickets.api"
import { getCommentsByTicketId } from "../../api/comments.api"
import { PATHS } from "../../routes/paths"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { Button } from "@mui/material"
import { Delete } from "@mui/icons-material"

export default function TicketDelete({ ticketId }: { ticketId: string }) {
    const navigate = useNavigate();

    const handleDelete = async () => {
        try {
            // Check for comments first
            const comments = await getCommentsByTicketId(ticketId);
            if (comments.length > 0) {
                Swal.fire({
                    icon: 'error',
                    title: 'Cannot Delete',
                    text: 'This ticket has comments and cannot be deleted.',
                    confirmButtonColor: '#10b981'
                });
                return;
            }

            // Confirm deletion
            const result = await Swal.fire({
                title: 'Are you sure?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#ef4444',
                cancelButtonColor: '#3b82f6',
                confirmButtonText: 'Yes, delete it!'
            });

            if (result.isConfirmed) {
                await deleteTicket(ticketId);
                await Swal.fire({
                    title: 'Deleted!',
                    text: 'Ticket has been deleted.',
                    icon: 'success',
                    confirmButtonColor: '#10b981'
                });
                navigate(PATHS.TICKETS);
            }
        } catch (error) {
            console.error("Failed to delete ticket", error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to delete ticket',
                confirmButtonColor: '#10b981'
            });
        }
    }

    return (
        <Button 
            variant="outlined" 
            color="error" 
            startIcon={<Delete />}
            onClick={handleDelete}
        >
            Delete Ticket
        </Button>
    )
}