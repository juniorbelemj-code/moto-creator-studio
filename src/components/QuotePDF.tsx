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
        borderRadius: 6,
        overflow: 'hidden',
        border: '1px solid #e5e7eb',
    },

    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#e2e8f0',
        paddingVertical: 6,
        paddingHorizontal: 8,
        fontWeight: 'bold',
    },

    tableRow: {
        flexDirection: 'row',
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderBottom: '1px solid #e5e7eb',
    },

    tableRowAlt: {
        backgroundColor: '#f8fafc',
    },

    colName: {
        width: '70%',
    },

    colPrice: {
        width: '30%',
        textAlign: 'right',
    },

    tableTotalRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 8,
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

            {/* ==================================================
          HEADER
          👉 AQUI FICA A LOGO DA EMPRESA
          Pode ser:
          - URL
          - base64
          - import local (recomendado)
      ================================================== */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Orçamento</Text>

                <Image
                    style={styles.logo}
                    src={
                        /* 🔴 COLOQUE SUA LOGO AQUI 🔴 */

                        // Exemplo URL:
                        // 'https://suaempresa.com/logo.png'

                        // Exemplo base64:
                        // 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...'

                        // Exemplo import local:
                        // require('@/assets/logo.png')

                        'https://lh3.googleusercontent.com/d/1Qin8rDKZjCzu0_0FUEBXTsRBNwU6L8US'
                    }
                />
            </View>

            {/* ==================================================
          MOTOCICLETA
      ================================================== */}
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

            {/* ==================================================
          ACESSÓRIOS
      ================================================== */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Acessórios Selecionados</Text>

                {accessories.length === 0 ? (
                    <Text>Nenhum acessório selecionado.</Text>
                ) : (
                    <View style={styles.table}>
                        <View style={styles.tableHeader}>
                            <Text style={styles.colName}>Descrição</Text>
                            <Text style={styles.colPrice}>Preço (R$)</Text>
                        </View>

                        {accessories.map((acc, index) => (
                            <View
                                key={acc.id}
                                style={[
                                    styles.tableRow,
                                    index % 2 === 0 && styles.tableRowAlt,
                                ]}
                            >
                                <Text style={styles.colName}>{acc.name}</Text>
                                <Text style={styles.colPrice}>
                                    {acc.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </Text>
                            </View>
                        ))}

                        <View style={styles.tableTotalRow}>
                            <Text style={[styles.colName, styles.tableTotalText]}>
                                Total de acessórios
                            </Text>
                            <Text style={[styles.colPrice, styles.tableTotalText]}>
                                R$ {accessoriesTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </Text>
                        </View>
                    </View>
                )}
            </View>

            {/* ==================================================
          RESUMO FINAL
      ================================================== */}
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
                        })}{' '}
                        sem juros
                    </Text>
                </View>
            </View>

            {/* ==================================================
          FOOTER
      ================================================== */}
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
        {({ loading }) => (loading ? 'Gerando PDF...' : 'Exportar Orçamento em PDF')}
    </PDFDownloadLink>
);
