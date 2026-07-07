import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Container,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete, Logout, Edit } from "@mui/icons-material";
import { useNavigate } from "react-router";
import {
  useTasks,
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
} from "../hooks/useTasks";

const STATUS_LABELS = {
  todo: "Todo",
  in_progress: "In progress",
  done: "Done",
};
const STATUS_COLORS = {
  todo: "default",
  in_progress: "warning",
  done: "success",
};

export default function TasksPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const { data: tasks, isLoading } = useTasks(filter);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTask.mutate({ title, description, status: "todo" });
    setTitle("");
    setDescription("");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  const handleOpenEditDialog = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim()) return;
    updateTask.mutate({
      id: editingTask.id,
      title: editTitle,
      description: editDescription,
      status: editingTask.status,
    });
    handleCloseEditDialog();
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h5">My tasks</Typography>
        <IconButton onClick={handleLogout}>
          <Logout />
        </IconButton>
      </Box>

      <form onSubmit={handleCreate}>
        <Stack spacing={1} mb={3}>
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />
          <TextField
            label="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={2}
          />
          <Button type="submit" variant="contained">
            create task
          </Button>
        </Stack>
      </form>

      <Select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        displayEmpty
        fullWidth
        sx={{ mb: 2, mt: 1 }}
      >
        <MenuItem value="">All statuses</MenuItem>
        <MenuItem value="todo">Todo</MenuItem>
        <MenuItem value="in_progress">In progress</MenuItem>
        <MenuItem value="done">Done</MenuItem>
      </Select>

      {isLoading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Stack spacing={2}>
          {tasks?.map((task) => (
            <Card key={task.id}>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                  }}
                >
                  <Box flex={1}>
                    <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                      {task.title}
                    </Typography>
                    {task.description && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {task.description}
                      </Typography>
                    )}
                  </Box>
                  <Stack direction="row" spacing={0.5}>
                    <IconButton
                      size="small"
                      onClick={() => handleOpenEditDialog(task)}
                      color="primary"
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => deleteTask.mutate(task.id)}
                      color="error"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Stack>
                </Box>
                <Box mt={1} display="flex" gap={1}>
                  {Object.keys(STATUS_LABELS).map((s) => (
                    <Chip
                      key={s}
                      label={STATUS_LABELS[s]}
                      size="small"
                      color={task.status === s ? STATUS_COLORS[s] : "default"}
                      variant={task.status === s ? "filled" : "outlined"}
                      onClick={() =>
                        updateTask.mutate({ id: task.id, status: s })
                      }
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      <Dialog
        open={isEditDialogOpen}
        onClose={handleCloseEditDialog}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Edit task</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              fullWidth
              multiline
              rows={3}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialog}>Cancel</Button>
          <Button
            onClick={handleSaveEdit}
            variant="contained"
            disabled={!editTitle.trim()}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
