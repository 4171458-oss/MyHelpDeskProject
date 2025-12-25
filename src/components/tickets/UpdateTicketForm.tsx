import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import { updateTicket } from "../../api/tickets.api"
import { getAgents } from "../../api/users.api"
import { getStatuses } from "../../api/statuses.api"
import { getPriorities } from "../../api/priorities.api"
import type { TicketUpdateRequest } from "../../types/ticket"
import type { User } from "../../types/auth"
import type { TicketStatusAndPariority } from "../../types/meta"
import type { Role } from "../../types/auth"
import Loader from "../common/Loader"
import ErrorState from "../common/ErrorState"
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography
} from "@mui/material"
import { Save } from "@mui/icons-material"
import { toast } from "react-toastify"

interface UpdateTicketFormProps {
  ticketId: string
  userRole: Role
  onClose: () => void
}

type FormData = {
  status_id?: string
  priority_id?: string
  assigned_to?: string
}

export default function UpdateTicketForm({
  ticketId,
  userRole,
  onClose,
}: UpdateTicketFormProps) {
  const [agents, setAgents] = useState<User[]>([])
  const [statuses, setStatuses] = useState<TicketStatusAndPariority[]>([])
  const [priorities, setPriorities] = useState<TicketStatusAndPariority[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>()

  const loadData = async () => {
    setLoading(true)
    setError("")
    try {
      const [statusesData, prioritiesData] = await Promise.all([
        getStatuses(),
        getPriorities(),
      ])
      setStatuses(statusesData)
      setPriorities(prioritiesData)

      if (userRole === "admin") {
        try {
          const agentsData = await getAgents()
          setAgents(agentsData)
        } catch (err) {
          console.error("Failed to load agents", err)
        }
      }
    } catch (err) {
      console.error("Failed to load form data", err)
      setError("Failed to load form data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [userRole])

  const onSubmit = async (data: FormData) => {
    try {
      const cleanData: Partial<TicketUpdateRequest> = {}
      
      if (data.status_id && String(data.status_id).trim() !== "") {
        cleanData.status_id = Number(data.status_id)
      }
      if (data.priority_id && String(data.priority_id).trim() !== "") {
        cleanData.priority_id = Number(data.priority_id)
      }
      if (data.assigned_to && String(data.assigned_to).trim() !== "") {
        cleanData.assigned_to = Number(data.assigned_to)
      }

      if (Object.keys(cleanData).length === 0) {
        toast.warning("Please fill at least one field to update")
        return
      }

      await updateTicket(ticketId, cleanData as TicketUpdateRequest)
      toast.success("Ticket updated successfully", { autoClose: 2000 })
      onClose()
      window.location.reload()
    } catch (error: any) {
      console.error("Failed to update ticket", error)
      toast.error(error?.response?.data?.message || "Failed to update ticket")
    }
  }

  return (
    <Box sx={{ pt: 2 }}>
      <Loader isLoading={loading}>
        {error ? (
          <ErrorState message={error} onRetry={loadData} />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      
              {(userRole === "admin" || userRole === "agent") && (
                <>
                  <TextField
                    select
                    label="Status"
                    fullWidth
                    defaultValue=""
                    {...register("status_id")}
                  >
                    <MenuItem value="">-- Keep Current --</MenuItem>
                    {statuses.map((status) => (
                      <MenuItem key={status.id} value={status.id}>
                        {status.name}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    select
                    label="Priority"
                    fullWidth
                    defaultValue=""
                    {...register("priority_id")}
                  >
                    <MenuItem value="">-- Keep Current --</MenuItem>
                    {priorities.map((priority) => (
                      <MenuItem key={priority.id} value={priority.id}>
                        {priority.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </>
              )}

              {userRole === "admin" && (
                <TextField
                  select
                  label="Assigned Agent"
                  fullWidth
                  defaultValue=""
                  disabled={agents.length === 0}
                  {...register("assigned_to")}
                  helperText={agents.length === 0 ? "No agents available" : ""}
                >
                  <MenuItem value="">-- Keep Current --</MenuItem>
                  {agents.map((agent) => (
                    <MenuItem key={agent.id} value={agent.id}>
                      {agent.name} ({agent.email})
                    </MenuItem>
                  ))}
                </TextField>
              )}

              <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isSubmitting}
                  startIcon={<Save />}
                >
                  {isSubmitting ? "Updating..." : "Update Ticket"}
                </Button>
              </Box>
            </Box>
          </form>
        )}
      </Loader>
    </Box>
  )
}


