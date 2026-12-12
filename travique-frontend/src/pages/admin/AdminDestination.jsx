
import { useEffect, useState } from "react";

// Mengambil fungsi API untuk mengelola destinasi
import {
    getDestinations,
    createDestination,
    updateDestination,
    deleteDestination,
} from "../../api/destinationApi";

// Mengambil component khusus manajemen destinasi
import DestinationSearch from "../../components/admin/destinations/DestinationSearch";
import DestinationTable from "../../components/admin/destinations/DestinationTable";
import DestinationFormModal from "../../components/admin/destinations/DestinationFormModal";
import DestinationDeleteModal from "../../components/admin/destinations/DestinationDeleteModal";

import Button from "../../components/common/Button";

// Data awal form destinasi
const initialForm = {
    name: "",
    description: "",
    location: "",
    image: null,
};

const AdminDestinations = () => {
    // Menyimpan seluruh data destinasi dari backend
    const [destinations, setDestinations] = useState([]);

    // Menyimpan data input form tambah dan edit
    const [form, setForm] = useState(initialForm);
    
    // Menyimpan ID destinasi yang sedang diedit
    const [editingId, setEditingId] = useState(null);

    // Menyimpan kata kunci pencarian
    const [search, setSearch] = useState("");

    // Mengatur status loading dan penyimpanan data
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    // Menyimpan pesan error dan status modal
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);

    // Menyimpan gambar sementara untuk preview
    const [imagePreview, setImagePreview] = useState(null);

    // Menyimpan destinasi yang dipilih untuk dihapus
    const [deleteTarget, setDeleteTarget] = useState(null);

    // Mengambil ulang daftar destinasi setelah ada perubahan
    const fetchDestinations = async () => {
        try {
            const data = await getDestinations();
            setDestinations(data);
        } catch (error) {
            console.error("Gagal mengambil destinasi:", error);

            setError(
                error.response?.data?.message ||
                "Gagal mengambil data destinasi."
            );
        }
    };

    // Mengambil data ketika halaman pertama kali dibuka
    useEffect(() => {
        let ignore = false;

        const loadDestinations = async () => {
            try {
                // Mengambil daftar destinasi dari API
                const data = await getDestinations();

                // Memperbarui state jika component masih aktif
                if (!ignore) {
                    setDestinations(data);
                }
            } catch (error) {
                console.error("Gagal mengambil destinasi:", error);

                if (!ignore) {
                    setError(
                        error.response?.data?.message ||
                        "Gagal mengambil data destinasi."
                    );
                }
            } finally {
                // Menghentikan loading setelah request selesai
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadDestinations();

        // Mencegah perubahan state setelah component dilepas
        return () => {
            ignore = true;
        };
    }, []);

    // Membersihkan URL gambar sementara agar tidak terjadi memory leak
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    // Menangani perubahan nilai input form
    const handleChange = (event) => {
        const { name, value, files } = event.target;

        // Memproses input khusus untuk gambar
        if (name === "image") {
            const file = files[0];

            setForm((previous) => ({
                ...previous,
                image: file || null,
            }));

            setImagePreview(
                file ? URL.createObjectURL(file) : null
            );

            return;
        }

        // Memperbarui nilai input lainnya
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Membuka modal untuk menambahkan destinasi baru
    const handleAdd = () => {
        setForm(initialForm);
        setEditingId(null);
        setImagePreview(null);
        setError("");
        setShowModal(true);
    };

    // Membuka modal edit dengan data destinasi yang dipilih
    const handleEdit = (destination) => {
        setForm({
            name: destination.name || "",
            description: destination.description || "",
            location: destination.location || "",
            image: null,
        });

        setEditingId(destination.id);
        setImagePreview(null);
        setError("");
        setShowModal(true);
    };

    // Menutup modal form dan mengembalikan state form ke kondisi awal
    const handleCloseModal = () => {
        if (saving) return;

        setShowModal(false);
        setForm(initialForm);
        setEditingId(null);
        setImagePreview(null);
        setError("");
    };

    // Menyimpan destinasi baru atau memperbarui destinasi
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");

            // FormData digunakan untuk mengirim data teks dan gambar
            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("description", form.description);
            formData.append("location", form.location);

            // Menambahkan gambar jika admin memilih file
            if (form.image) {
                formData.append("image", form.image);
            }

            // Memeriksa apakah sedang menambahkan atau mengedit data
            if (editingId) {
                await updateDestination(editingId, formData);
            } else {
                await createDestination(formData);
            }

            // Menutup modal dan mengembalikan form ke kondisi awal
            setShowModal(false);
            setForm(initialForm);
            setEditingId(null);
            setImagePreview(null);

            // Memuat ulang daftar setelah penyimpanan berhasil
            await fetchDestinations();
        } catch (error) {
            console.error("Gagal menyimpan destinasi:", error);

            // Mengambil pesan validasi dari Laravel jika tersedia
            const validationErrors = error.response?.data?.errors;

            if (validationErrors) {
                setError(
                    Object.values(validationErrors)
                        .flat()
                        .join(" ")
                );
            } else {
                setError(
                    error.response?.data?.message ||
                    "Gagal menyimpan destinasi."
                );
            }
        } finally {
            setSaving(false);
        }
    };

    // Membuka modal konfirmasi hapus untuk destinasi yang dipilih
    const handleDelete = (destination) => {
        setDeleteTarget(destination);
        setError("");
    };

    // Menghapus destinasi setelah admin memberikan konfirmasi
    const handleConfirmDelete = async () => {
        if (!deleteTarget) return;

        try {
            setDeleting(true);
            setError("");

            await deleteDestination(deleteTarget.id);

            // Menghapus data dari state setelah API berhasil
            setDestinations((previous) =>
                previous.filter(
                    (item) => item.id !== deleteTarget.id
                )
            );

            setDeleteTarget(null);
        } catch (error) {
            console.error("Gagal menghapus destinasi:", error);

            setError(
                error.response?.data?.message ||
                "Gagal menghapus destinasi."
            );
        } finally {
            setDeleting(false);
        }
    };

    // Menyaring data berdasarkan nama atau lokasi destinasi
    const filteredDestinations = destinations.filter((item) => {
        const keyword = search.toLowerCase();

        return (
            item.name?.toLowerCase().includes(keyword) ||
            item.location?.toLowerCase().includes(keyword)
        );
    });

    // Mengubah path gambar Laravel menjadi URL yang dapat ditampilkan
    const getImageUrl = (image) => {
        if (!image) return null;

        // Menggunakan URL langsung jika gambar sudah berupa URL lengkap
        if (image.startsWith("http")) {
            return image;
        }

        const baseUrl = (
            import.meta.env.VITE_API_BASE_URL || ""
        ).replace(/\/api\/?$/, "");

        const imagePath = image.replace(/^\/?storage\//, "");

        return `${baseUrl}/storage/${imagePath}`;
    };

    return (
        <div className="space-y-8">

            {/* Heading halaman dan tombol tambah destinasi */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-[#525252]">
                        MANAGEMENT
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-[#172B3A]">
                        Destinations
                    </h1>

                    <p className="mt-2 text-sm text-[#78838B]">
                        Kelola destinasi wisata yang tersedia di Travique.
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={handleAdd}
                    
                >
                    + Tambah Destinasi
                </Button>

                {/* <button
                    type="button"
                    onClick={handleAdd}
                    className="rounded-lg bg-[#0264D3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0055B5]"
                >
                    + Tambah Destinasi
                </button> */}
            </section>

            {/* Menampilkan pesan error di luar modal */}
            {error && !showModal && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Area daftar destinasi dan pencarian */}
            <section className="overflow-hidden rounded-xl border border-[#E7E5DF] bg-white">

                {/* Header tabel dan component pencarian */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#E7E5DF] p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-bold text-[#172B3A]">
                            Daftar Destinasi
                        </h2>

                        <p className="mt-1 text-xs text-[#78838B]">
                            Total {destinations.length} destinasi
                        </p>
                    </div>

                    <DestinationSearch
                        search={search}
                        onSearchChange={setSearch}
                    />
                </div>

                {/* Component tabel untuk menampilkan data destinasi */}
                <DestinationTable
                    destinations={filteredDestinations}
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    getImageUrl={getImageUrl}
                />
            </section>

            {/* Modal tambah dan edit destinasi */}
            {showModal && (
                <DestinationFormModal
                    form={form}
                    editingId={editingId}
                    error={error}
                    saving={saving}
                    imagePreview={imagePreview}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onClose={handleCloseModal}
                />
            )}

            {/* Modal konfirmasi penghapusan destinasi */}
            <DestinationDeleteModal
                destination={deleteTarget}
                deleting={deleting}
                onConfirm={handleConfirmDelete}
                onClose={() => setDeleteTarget(null)}
            />
        </div>
    );
};

export default AdminDestinations;
