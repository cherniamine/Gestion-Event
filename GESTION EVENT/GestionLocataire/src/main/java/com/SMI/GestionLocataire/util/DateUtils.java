package com.SMI.GestionLocataire.util;

import java.text.SimpleDateFormat;
import java.util.Date;

public class DateUtils {
    public static String formatFullDate(Date date) {
        SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss");
        return sdf.format(date);
    }
}
