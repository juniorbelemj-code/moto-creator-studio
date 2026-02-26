import React from 'react';
import {
    Page,
    Text,
    View,
    Document,
    StyleSheet,
    PDFDownloadLink,
    Image,
} from '@react-pdf/renderer';
import type { Accessory } from '@/data/mockData';

/* ======================================================
   PROPS
====================================================== */
interface QuotePDFProps {
    motorcycleName: string;
    motorcyclePrice: number;
    accessories: Accessory[];
    accessoriesTotal: number;
    total: number;
    installments: number;
    installmentValue: number;
}

/* ======================================================
   ESTILOS
====================================================== */
const styles = StyleSheet.create({
    page: {
        padding: 36,
        fontFamily: 'Helvetica',
        fontSize: 11,
        backgroundColor: '#f1f5f9',
        color: '#0f172a',
    },

    /* ---------- HEADER ---------- */
    header: {
        marginBottom: 26,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    logo: {
        width: 60,
        height: 60,
        objectFit: 'contain',
    },

    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0ea5e9',
    },

    /* ---------- SECTIONS ---------- */
    section: {
        marginBottom: 18,
        padding: 16,
        backgroundColor: '#ffffff',
        borderRadius: 10,
        border: '1px solid #e5e7eb',
    },

    sectionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#2563eb',
        marginBottom: 12,
    },

    row: {
        flexDirection: 'row',
        marginBottom: 6,
    },

    label: {
        width: 140,
        fontWeight: 'bold',
        color: '#334155',
    },

    value: {
        color: '#0f172a',
    },

    /* ---------- TABLE ---------- */
    table: {
        marginTop: 6,
        borderRadius: 8,
        overflow: 'hidden',
        border: '1px solid #e5e7eb',
    },

    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#e2e8f0',
        paddingVertical: 8,
        paddingHorizontal: 10,
        fontWeight: 'bold',
    },

    tableRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderBottom: '1px solid #e5e7eb',
        alignItems: 'flex-start',
    },

    tableRowAlt: {
        backgroundColor: '#f8fafc',
    },

    colName: {
        width: '40%',
    },

    colPrice: {
        width: '20%',
        textAlign: 'right',
    },

    colStock: {
        width: '40%',
        alignItems: 'flex-end',
    },

    /* ---------- STOCK (COMPACTO À DIREITA) ---------- */
    stockItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 6,
        marginBottom: 4,
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 999,
        backgroundColor: '#f1f5f9',
    },

    stockCompany: {
        fontWeight: 'bold',
        color: '#1e293b',
        fontSize: 10,
    },

    stockQty: {
        color: '#2563eb',
        fontSize: 10,
    },

    tableTotalRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 10,
        backgroundColor: '#f1f5f9',
    },

    tableTotalText: {
        fontWeight: 'bold',
    },

    /* ---------- FOOTER ---------- */
    footer: {
        marginTop: 24,
        textAlign: 'center',
        fontSize: 9,
        color: '#64748b',
    },
});

/* ======================================================
   DOCUMENTO PDF
====================================================== */
export const QuotePDFDoc: React.FC<QuotePDFProps> = ({
    motorcycleName,
    motorcyclePrice,
    accessories,
    accessoriesTotal,
    total,
    installments,
    installmentValue,
}) => (
    <Document>
        <Page size="A4" style={styles.page}>

            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Orçamento</Text>
                <Image
                    style={styles.logo}
                    src="https://lh3.googleusercontent.com/d/1Qin8rDKZjCzu0_0FUEBXTsRBNwU6L8US"
                />
            </View>

            {/* MOTOCICLETA */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Motocicleta</Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Modelo</Text>
                    <Text style={styles.value}>{motorcycleName}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Valor</Text>
                    <Text style={styles.value}>
                        R$ {motorcyclePrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </Text>
                </View>
            </View>

            {/* ACESSÓRIOS */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Acessórios Selecionados</Text>

                <View style={styles.table}>
                    <View style={styles.tableHeader}>
                        <Text style={styles.colName}>Descrição</Text>
                        <Text style={styles.colPrice}>Preço</Text>
                        <Text style={styles.colStock}>Estoque</Text>
                    </View>

                    {accessories.map((acc, index) => {
                        const stockList = Array.isArray(acc.stock)
                            ? acc.stock
                                  .filter((s) => s.quantity > 0)
                                  .sort((a, b) => b.quantity - a.quantity)
                            : [];

                        return (
                            <View
                                key={acc.id}
                                style={[
                                    styles.tableRow,
                                    index % 2 === 0 && styles.tableRowAlt,
                                ]}
                            >
                                <Text style={styles.colName}>{acc.name}</Text>

                                <Text style={styles.colPrice}>
                                    {acc.price.toLocaleString('pt-BR', {
                                        minimumFractionDigits: 2,
                                    })}
                                </Text>

                                <View style={styles.colStock}>
                                    {stockList.length ? (
                                        stockList.map((s, i) => (
                                            <View key={i} style={styles.stockItem}>
                                                <Text style={styles.stockCompany}>
                                                    {s.empresa}
                                                </Text>
                                                <Text style={styles.stockQty}>
                                                    {s.quantity} un
                                                </Text>
                                            </View>
                                        ))
                                    ) : (
                                        <Text>—</Text>
                                    )}
                                </View>
                            </View>
                        );
                    })}

                    <View style={styles.tableTotalRow}>
                        <Text style={[styles.colName, styles.tableTotalText]}>
                            Total de acessórios
                        </Text>
                        <Text style={[styles.colPrice, styles.tableTotalText]}>
                            R$ {accessoriesTotal.toLocaleString('pt-BR', {
                                minimumFractionDigits: 2,
                            })}
                        </Text>
                        <Text style={styles.colStock} />
                    </View>
                </View>
            </View>

            {/* RESUMO */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Resumo Final</Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Valor total</Text>
                    <Text style={styles.value}>
                        R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Parcelamento</Text>
                    <Text style={styles.value}>
                        {installments}x de R$ {installmentValue.toLocaleString('pt-BR', {
                            minimumFractionDigits: 2,
                        })} sem juros
                    </Text>
                </View>
            </View>

            <Text style={styles.footer}>
                Orçamento gerado em {new Date().toLocaleDateString('pt-BR')}
            </Text>

        </Page>
    </Document>
);

/* ======================================================
   BOTÃO DOWNLOAD
====================================================== */
export const ExportQuotePDFButton: React.FC<QuotePDFProps> = (props) => (
    <PDFDownloadLink
        document={<QuotePDFDoc {...props} />}
        fileName={`Orcamento_${props.motorcycleName.replace(/\s+/g, '_')}.pdf`}
        style={{
            display: 'inline-block',
            marginTop: 10,
            width: '100%',
            textAlign: 'center',
            padding: '12px 26px',
            borderRadius: 10,
            background: 'linear-gradient(to right, #0ea5e9, #2563eb)',
            color: '#ffffff',
            fontWeight: 'bold',
            textDecoration: 'none',
            fontSize: 15,
        }}
    >
        {({ loading }) => (loading ? 'Gerando PDF...' : 'Ver proposta com essa configuração')}
    </PDFDownloadLink>
);
