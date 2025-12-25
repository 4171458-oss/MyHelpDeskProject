import { useForm } from "react-hook-form"
import { createUser } from "../../api/users.api"
import type { FormData } from "../../types/auth"
import Swal from "sweetalert2"
import { TextField, Button, Box, Stack, MenuItem } from "@mui/material"

interface CreateUserFormProps {
  onClose: () => void
  onUserCreated: () => void
}

export default function CreateUserForm({ onClose, onUserCreated }: CreateUserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    try {
      await createUser(data as any)
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'User created successfully',
        timer: 1500,
        showConfirmButton: false
      });
      onUserCreated()
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || "Failed to create user";
      let displayMessage = errorMessage;

      if (errorMessage.toLowerCase().includes('duplicate') || errorMessage.toLowerCase().includes('unique') || errorMessage.toLowerCase().includes('already exists')) {
        displayMessage = 'A user with this email already exists.';
      }

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: displayMessage
      });
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <TextField
        margin="normal"
        required
        fullWidth
        id="name"
        label="Name"
        autoFocus
        error={!!errors.name}
        helperText={errors.name?.message}
        {...register("name", { required: "Name is required" })}
      />
      
      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email Address"
        type="email"
        error={!!errors.email}
        helperText={errors.email?.message}
        {...register("email", { required: "Email is required" })}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        id="password"
        label="Password"
        type="password"
        error={!!errors.password}
        helperText={errors.password?.message}
        {...register("password", { 
          required: "Password is required", 
          minLength: { value: 6, message: "Password must be at least 6 characters" } 
        })}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        id="role"
        select
        label="Role"
        defaultValue=""
        error={!!errors.role}
        helperText={errors.role?.message}
        {...register("role", { required: "Role is required" })}
      >
        <MenuItem value="admin">Admin</MenuItem>
        <MenuItem value="agent">Agent</MenuItem>
        <MenuItem value="customer">Customer</MenuItem>
      </TextField>

      <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: 'center', width: '100%' }}>
        <Button onClick={onClose} disabled={isSubmitting} variant="outlined">
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create User"}
        </Button>
      </Stack>
    </Box>
  )
}
