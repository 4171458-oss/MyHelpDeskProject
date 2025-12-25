// CreateStatusForm (POST /statuses)
import React from 'react';
import { useForm } from 'react-hook-form';
import { addStatus } from '../../api/statuses.api';
import type { TicketStatusAndPariority } from '../../types/meta';
import { TextField, Button, Box, Stack } from '@mui/material';
import Swal from 'sweetalert2';

interface CreateStatusFormProps {
  onClose?: () => void;
  onSuccess?: () => void;
}

export default function CreateStatusForm({ onClose, onSuccess }: CreateStatusFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TicketStatusAndPariority>();

  const onSubmit = async (data: TicketStatusAndPariority) => {
    try {
      await addStatus(data);
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Status created successfully',
        timer: 1500,
        showConfirmButton: false
      });
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (error: any) {
      console.error('Failed to create status', error);
      const errorMessage = error.response?.data?.message || 'Failed to create status';
      let displayMessage = errorMessage;
      
      if (error.response?.status ===500 || errorMessage.toLowerCase().includes('duplicate') || errorMessage.toLowerCase().includes('unique') || errorMessage.toLowerCase().includes('already exists')) {
        displayMessage = 'Error: This Status already exists in the system.';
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
        label="Status Name"
        autoFocus
        error={!!errors.name}
        helperText={errors.name?.message}
        {...register('name', { required: 'Status name is required' })}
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
          {isSubmitting ? 'Creating...' : 'Create Status'}
        </Button>
      </Stack>
    </Box>
  );
}