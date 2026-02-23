import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Stack,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employeesApi";

const EMPTY_FORM = {
  first_name: "",
  last_name: "",
  email: "",
  birthdate: "",
  salary: "",
};

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // Bottom add form
  const [newForm, setNewForm] = useState(EMPTY_FORM);

  // Inline edit
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);

  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    msg: "",
  });

  const openToast = (severity, msg) =>
    setToast({ open: true, severity, msg });
  const closeToast = () => setToast((t) => ({ ...t, open: false }));

  async function refresh() {
    setLoading(true);
    try {
      const data = await getEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (e) {
      openToast("error", "Could not load employees");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const setNewField = (key) => (e) =>
    setNewForm((prev) => ({ ...prev, [key]: e.target.value }));
  const setEditField = (key) => (e) =>
    setEditForm((prev) => ({ ...prev, [key]: e.target.value }));

  const canAdd = useMemo(() => {
    return (
      newForm.first_name.trim() &&
      newForm.last_name.trim() &&
      newForm.email.trim()
    );
  }, [newForm]);

  const canSaveEdit = useMemo(() => {
    return (
      editForm.first_name.trim() &&
      editForm.last_name.trim() &&
      editForm.email.trim()
    );
  }, [editForm]);

  const handleAdd = async () => {
    try {
      if (!canAdd) {
        openToast("warning", "Fill out First Name, Last Name, and Email.");
        return;
      }

      const payload = {
        first_name: newForm.first_name.trim(),
        last_name: newForm.last_name.trim(),
        email: newForm.email.trim(),
        birthdate: newForm.birthdate ? newForm.birthdate : null,
        salary: newForm.salary === "" ? null : Number(newForm.salary),
      };

      await addEmployee(payload);
      openToast("success", "Employee added!");
      setNewForm(EMPTY_FORM);
      await refresh();
    } catch (e) {
      openToast("error", "Add failed");
    }
  };

  const startEdit = (emp) => {
    setEditingId(emp.employee_id);
    setEditForm({
      first_name: emp.first_name ?? "",
      last_name: emp.last_name ?? "",
      email: emp.email ?? "",
      birthdate: emp.birthdate ? String(emp.birthdate).slice(0, 10) : "",
      salary: emp.salary ?? "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(EMPTY_FORM);
  };

  const saveEdit = async () => {
    try {
      if (!canSaveEdit) {
        openToast("warning", "Fill out First Name, Last Name, and Email.");
        return;
      }

      const payload = {
        first_name: editForm.first_name.trim(),
        last_name: editForm.last_name.trim(),
        email: editForm.email.trim(),
        birthdate: editForm.birthdate ? editForm.birthdate : null,
        salary: editForm.salary === "" ? null : Number(editForm.salary),
      };

      await updateEmployee(editingId, payload);
      openToast("success", "Employee updated!");
      cancelEdit();
      await refresh();
    } catch (e) {
      openToast("error", "Update failed");
    }
  };

  const handleDelete = async (emp) => {
    const ok = window.confirm(`Delete ${emp.first_name} ${emp.last_name}?`);
    if (!ok) return;

    try {
      await deleteEmployee(emp.employee_id);
      openToast("success", "Employee deleted!");
      await refresh();
    } catch (e) {
      openToast("error", "Delete failed");
    }
  };

  return (
    <Box>
      {/* ===== SECTION 1: Employee List ===== */}
      <section className="section-box">
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Employee List
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>First Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Last Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Birthdate</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Salary</TableCell>
                <TableCell sx={{ fontWeight: 700, width: 180 }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {employees.map((emp) => {
                const isEditing = editingId === emp.employee_id;

                return (
                  <TableRow key={emp.employee_id} hover>
                    <TableCell>
                      {isEditing ? (
                        <TextField
                          size="small"
                          value={editForm.first_name}
                          onChange={setEditField("first_name")}
                        />
                      ) : (
                        emp.first_name
                      )}
                    </TableCell>

                    <TableCell>
                      {isEditing ? (
                        <TextField
                          size="small"
                          value={editForm.last_name}
                          onChange={setEditField("last_name")}
                        />
                      ) : (
                        emp.last_name
                      )}
                    </TableCell>

                    <TableCell>
                      {isEditing ? (
                        <TextField
                          size="small"
                          value={editForm.email}
                          onChange={setEditField("email")}
                        />
                      ) : (
                        emp.email
                      )}
                    </TableCell>

                    <TableCell>
                      {isEditing ? (
                        <TextField
                          size="small"
                          type="date"
                          value={editForm.birthdate}
                          onChange={setEditField("birthdate")}
                          InputLabelProps={{ shrink: true }}
                        />
                      ) : emp.birthdate ? (
                        String(emp.birthdate).slice(0, 10)
                      ) : (
                        ""
                      )}
                    </TableCell>

                    <TableCell>
                      {isEditing ? (
                        <TextField
                          size="small"
                          type="number"
                          value={editForm.salary}
                          onChange={setEditField("salary")}
                        />
                      ) : emp.salary !== null && emp.salary !== undefined ? (
                        Number(emp.salary).toLocaleString()
                      ) : (
                        ""
                      )}
                    </TableCell>

                    <TableCell>
                      {isEditing ? (
                        <Stack direction="row" spacing={1}>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={saveEdit}
                            disabled={!canSaveEdit}
                          >
                            Save
                          </Button>
                          <Button size="small" onClick={cancelEdit}>
                            Cancel
                          </Button>
                        </Stack>
                      ) : (
                        <Stack direction="row" spacing={1}>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => startEdit(emp)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            color="error"
                            onClick={() => handleDelete(emp)}
                          >
                            Delete
                          </Button>
                        </Stack>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}

              {employees.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: "center", py: 4, opacity: 0.7 }}>
                    No employees found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </section>

      {/* ===== SECTION 2: Add New Employee (bottom) ===== */}
      <section className="section-box">
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Add New Employee
        </Typography>

        {/* Keep it compact like the sample */}
        <Stack spacing={2} sx={{ maxWidth: 420 }}>
          <TextField
            label="First Name"
            size="small"
            value={newForm.first_name}
            onChange={setNewField("first_name")}
          />
          <TextField
            label="Last Name"
            size="small"
            value={newForm.last_name}
            onChange={setNewField("last_name")}
          />
          <TextField
            label="Email"
            size="small"
            value={newForm.email}
            onChange={setNewField("email")}
          />
          <TextField
            label="Birthdate"
            type="date"
            size="small"
            value={newForm.birthdate}
            onChange={setNewField("birthdate")}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Salary"
            type="number"
            size="small"
            value={newForm.salary}
            onChange={setNewField("salary")}
          />

          <Box>
            <Button variant="contained" onClick={handleAdd} disabled={!canAdd}>
              Add Employee
            </Button>
          </Box>
        </Stack>
      </section>

      <Snackbar open={toast.open} autoHideDuration={3000} onClose={closeToast}>
        <Alert severity={toast.severity} onClose={closeToast} sx={{ width: "100%" }}>
          {toast.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}