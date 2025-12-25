// CreatePriorityForm (POST /priorities)
import React from "react"
import { useForm } from "react-hook-form"
import { addPriority } from "../../api/priorities.api"
import { TextField, Button, Box, Stack } from "@mui/material"
import Swal from "sweetalert2"

type CreatePriorityFormData = {
  name: string;
}

interface CreatePriorityFormProps {
  onClose?: () => void;
  onSuccess?: () => void;
}

export default function CreatePriorityForm({ onClose, onSuccess }: CreatePriorityFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreatePriorityFormData>()

  const onSubmit = async (data: CreatePriorityFormData) => {
    try {
      await addPriority({ id: 0, name: data.name });
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Priority created successfully',
        timer: 1500,
        showConfirmButton: false
      });
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (error: any) {
      console.error("Failed to create priority", error);
      const errorMessage = error.response?.data?.message || "Failed to create priority";
      let displayMessage = errorMessage;

      if (error.response?.status === 500 || errorMessage.toLowerCase().includes('duplicate') || errorMessage.toLowerCase().includes('unique') || errorMessage.toLowerCase().includes('already exists')) {
        displayMessage = 'Error: This Priority already exists in the system.';
      }

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: displayMessage
      });
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <TextField
        margin="normal"
        required
        fullWidth
        id="name"
        label="Priority Name"
        autoFocus
        error={!!errors.name}
        helperText={errors.name?.message}
        {...register("name", {
          required: "Priority name is required",
          minLength: { value: 2, message: "Minimum length is 2" },
          maxLength: { value: 128, message: "Maximum length exceeded" },
        })}
      />
      <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: 'center', width: '100%' }}>
        {onClose && (
          <Button onClick={onClose} disabled={isSubmitting} variant="outlined">
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating...' : 'Create Priority'}
        </Button>
      </Stack>
    </Box>
  );
}
