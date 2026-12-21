using System;
using System.Globalization;
using System.Windows;
using System.Windows.Controls;

namespace Lpk5bWpf;

public partial class MainWindow : Window
{
    private double operand1 = 0;
    private string currentOperator = "";
    private bool newNumber = true;
    private bool isError = false;

    public MainWindow()
    {
        InitializeComponent();
    }

    private void ResetState()
    {
        DisplayTextBox.Text = "0";
        operand1 = 0;
        currentOperator = "";
        newNumber = true;
        isError = false;
    }

    private void Tombol_Click(object sender, RoutedEventArgs e)
    {
        if (sender is not Button btn || btn.Content is not string label)
            return;

        if (label == "C")
        {
            ResetState();
            return;
        }

        // Mencegah crash jika tombol ditekan saat layar menampilkan pesan error
        if (isError)
        {
            if (label is "±" or "=" or "+" or "-" or "×" or "÷")
                return;

            ResetState();
        }

        switch (label)
        {
            case "±":
                double v = double.Parse(DisplayTextBox.Text, CultureInfo.InvariantCulture);
                DisplayTextBox.Text = v == 0 ? "0" : FormatHasil(-v);
                break;

            case "+":
            case "-":
            case "×":
            case "÷":
                operand1 = double.Parse(DisplayTextBox.Text, CultureInfo.InvariantCulture);
                currentOperator = label;
                newNumber = true;
                break;

            case "=":
                Hitung();
                currentOperator = "";
                break;

            case ".":
                if (newNumber)
                {
                    DisplayTextBox.Text = "0.";
                    newNumber = false;
                }
                else if (!DisplayTextBox.Text.Contains('.'))
                {
                    DisplayTextBox.Text += ".";
                }
                break;

            default: // angka 0-9
                if (newNumber || DisplayTextBox.Text == "0")
                {
                    DisplayTextBox.Text = label;
                    newNumber = false;
                }
                else
                {
                    DisplayTextBox.Text += label;
                }
                break;
        }
    }

    private void Hitung()
    {
        if (string.IsNullOrEmpty(currentOperator))
            return;

        double operand2 = double.Parse(DisplayTextBox.Text, CultureInfo.InvariantCulture);
        double hasil = 0;

        switch (currentOperator)
        {
            case "+":
                hasil = operand1 + operand2;
                break;
            case "-":
                hasil = operand1 - operand2;
                break;
            case "×":
                hasil = operand1 * operand2;
                break;
            case "÷":
                if (operand2 == 0)
                {
                    DisplayTextBox.Text = "Error: div by 0";
                    newNumber = true;
                    isError = true;
                    return;
                }
                hasil = operand1 / operand2;
                break;
            default:
                return;
        }

        DisplayTextBox.Text = FormatHasil(hasil);
        newNumber = true;
    }

    private static string FormatHasil(double nilai)
    {
        if (nilai % 1 == 0 && Math.Abs(nilai) < 1e15)
            return ((long)nilai).ToString(CultureInfo.InvariantCulture);

        return Math.Round(nilai, 10).ToString(CultureInfo.InvariantCulture);
    }
}